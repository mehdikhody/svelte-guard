import type { Guard } from '#lib';
import { hasRole } from '../../../../demo/users.ts';

/** Stricter than its parent: admins see /admin, only owners see billing. */
export const guard: Guard = ({ locals }) => hasRole(locals.user, 'owner');
