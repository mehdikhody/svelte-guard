import type { RequestHandler } from './$types.js';
import { error, redirect } from '@sveltejs/kit';
import { USERS, safeNext } from '../../../demo/users.ts';

// Demo only: a real sign-in is a POST that checks credentials.
export const GET: RequestHandler = ({ cookies, url }) => {
	const user = USERS[url.searchParams.get('as') ?? ''];
	if (!user) error(400, 'Unknown user');

	cookies.set('session', user.id, { path: '/', httpOnly: true, sameSite: 'lax' });
	redirect(303, safeNext(url.searchParams.get('next')));
};
