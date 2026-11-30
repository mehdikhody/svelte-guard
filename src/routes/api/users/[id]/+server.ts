import type { RequestHandler } from './$types.js';
import { error } from '@sveltejs/kit';
import { USERS } from '../../../../demo/users.ts';

export const GET: RequestHandler = ({ params }) => {
	const user = USERS[params.id];
	if (!user) error(404, 'User not found');
	return Response.json(user);
};

// Demo: pretends to delete, so the data stays the same between requests.
export const DELETE: RequestHandler = ({ params }) => {
	if (!USERS[params.id]) error(404, 'User not found');
	return new Response(null, { status: 204 });
};
