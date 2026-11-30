import type { RequestHandler } from './$types.js';
import { redirect } from '@sveltejs/kit';

export const GET: RequestHandler = ({ cookies }) => {
	cookies.delete('session', { path: '/' });
	redirect(303, '/');
};
