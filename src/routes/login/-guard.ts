import type { Guard } from '#lib';
import { redirect } from '@sveltejs/kit';
import { safeNext } from '../../demo/users.ts';

/** Guest-only: signed-in users skip the login page. */
export const guard: Guard = ({ locals, url }) => {
	if (locals.user) redirect(303, safeNext(url.searchParams.get('next')));
	return true;
};
