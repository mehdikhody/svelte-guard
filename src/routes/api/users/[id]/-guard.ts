import type { Guard } from '#lib';
import { apiScope } from '../../../../demo/users.ts';

/** Per-method rule: any token may read, only a write token may change data. */
export const guard: Guard = ({ request }) =>
	request.method === 'GET' || apiScope(request) === 'write';
