import type { Guard } from '#lib';
import { hasRole } from '../../../../demo/users.ts';

/** Ownership: you can open your own profile; admins can open anyone's. `params.id` is typed. */
export const guard: Guard<'/(app)/users/[id]'> = ({ params, locals }) =>
	params.id === locals.user?.id || hasRole(locals.user, 'admin');
