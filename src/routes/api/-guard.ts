import type { Guard } from '#lib';
import { apiScope } from '../../demo/users.ts';

/** Every /api route needs a valid bearer token; onDeny answers 401 JSON. */
export const guard: Guard = ({ request }) => !!apiScope(request);
