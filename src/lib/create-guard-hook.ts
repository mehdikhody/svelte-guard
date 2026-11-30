import type { Handle } from '@sveltejs/kit/hooks';
import type { GlobFiles, GuardFile, GuardHookOptions, Guards } from './types.js';
import { LoadGuards } from './load-guard.js';
import { error } from '@sveltejs/kit';

/** A guard covers its own route and everything nested under it. */
const covers = (guardId: string, routeId: string) =>
	guardId === '/' || routeId === guardId || routeId.startsWith(`${guardId}/`);

/**
 * Create the guard hook.
 * Guards are loaded from the glob files on the first request
 * and run, parent first, before the route handler.
 */
export const createGuardHook = (
	files: GlobFiles<unknown>,
	{ onDeny = () => error(403, 'Forbidden') }: GuardHookOptions = {}
): Handle => {
	let loading: Promise<Guards> | undefined;

	/** Loads the guards once; a failed load is retried on the next request. */
	const getGuards = () => {
		loading ??= LoadGuards(files as GlobFiles<GuardFile>).catch((cause) => {
			loading = undefined;
			throw cause;
		});
		return loading;
	};

	return async ({ event, resolve }) => {
		const guards = await getGuards();
		const routeId = event.route.id || '/';

		for (const [guardId, { guard }] of Object.entries(guards)) {
			if (!covers(guardId, routeId)) continue;
			if (!(await guard(event))) return onDeny(event, guardId);
		}

		return resolve(event);
	};
};
