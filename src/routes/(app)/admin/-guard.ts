import type { Guard } from '#lib';
import { hasRole } from '../../../demo/users.ts';

/** Runs after the (app) guard, so the user is signed in here. */
export const guard: Guard = ({ locals }) => hasRole(locals.user, 'admin');
