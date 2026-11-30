import type { GlobFiles, GuardFile, Guards } from './types.js';

// `routes/<dir>/-guard.ts|js`; anything else the glob caught (e.g. `-guard.test.ts`) is skipped.
const GUARD_FILE = /(?:^|\/)routes\/(?:(.+)\/)?-guard\.[cm]?[jt]s$/;

const depth = (routeId: string) => (routeId === '/' ? 0 : routeId.split('/').length);

/**
 * Load the guards from the guard files.
 * returns a record with the guards and the route id
 * as key for each guard, ordered parent first.
 */
export const LoadGuards = async (files: GlobFiles<GuardFile>) => {
	const found: [string, GuardFile['guard']][] = [];

	for (const filename in files) {
		const match = filename.match(GUARD_FILE);
		if (!match) continue;

		const mod = await files[filename]();
		if (typeof mod?.guard !== 'function') {
			// fail closed: a typo'd export must not leave the route unprotected
			throw new Error(`svelte-guard: ${filename} must export a \`guard\` function`);
		}

		found.push([`/${match[1] ?? ''}`, mod.guard]);
	}

	found.sort(([a], [b]) => depth(a) - depth(b));

	const guards: Guards = {};
	for (const [routeId, guard] of found) guards[routeId] = { guard };
	return guards;
};
