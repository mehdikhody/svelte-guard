import type { Handle } from '@sveltejs/kit/hooks';
import { USERS } from './users.ts';

/**
 * Demo session: the `session` cookie holds a user id.
 * A real app verifies a signed session (better-auth, Lucia, ...) here instead.
 */
export const AuthHook: Handle = ({ event, resolve }) => {
	event.locals.user = USERS[event.cookies.get('session') ?? ''];
	return resolve(event);
};
