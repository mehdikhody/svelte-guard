import type { RequestHandler } from './$types.js';

export const GET: RequestHandler = async () => {
	return Response.json({
		ok: true,
		message: 'There is no users'
	});
};
