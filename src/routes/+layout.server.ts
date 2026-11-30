import type { LayoutServerLoad } from './$types.js';

/**
 * Reading `url.pathname` makes this load re-run on every navigation, so every
 * client-side navigation asks the server and goes through the guards.
 */
export const load: LayoutServerLoad = ({ locals, url }) => ({
	user: locals.user,
	path: url.pathname
});
