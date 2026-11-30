import type { Handle } from '@sveltejs/kit/hooks';
import type { GlobFiles, GuardFile, Guards } from './types.js';
import { LoadGuards } from './load-guard.js';
import { error } from '@sveltejs/kit';

/** A guard covers its own route and everything nested under it. */
const covers = (guardId: string, routeId: string) =>
	guardId === '/' || routeId === guardId || routeId.startsWith(`${guardId}/`);

/**
 * Create the guard hook.
 * Guards will be loaded from the glob files and
 * will be executed before the route handler.
 */
export const createGuardHook = (files: GlobFiles<unknown>): Handle => {
	let loading: Promise<Guards> | undefined;

	/** Loads the guards once; a failed load is retried on the next request. */
	const getGuards = () => {
		loading ??= LoadGuards(files as GlobFiles<GuardFile>)
			.then((guards) => Object.freeze(guards))
			.catch((cause) => {
				loading = undefined;
				throw cause;
			});
		return loading;
	};

	/**
	 * The guard handler.
	 * This handler is responsible for checking the route guards
	 * and alowing or denying the access to the route.
	 */
	return async ({ event, resolve }) => {
		const guards = await getGuards();
		const routeId = event.route.id || '/';

		for (const [guardId, { guard }] of Object.entries(guards)) {
			if (!covers(guardId, routeId)) continue;
			if (!(await guard(event))) {
				error(403, 'Forbidden');
			}
		}

		Reflect.set(event.locals, 'guards', guards);
		return await resolve(event);
	};
};
