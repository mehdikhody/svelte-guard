import type { Guard } from '#lib';

/** Guards /api and every route under it. */
export const guard: Guard = ({ request }) => {
	return request.headers.get('Authorization') === 'Bearer demo-token';
};
