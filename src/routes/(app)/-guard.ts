import type { Guard } from '#lib';

/** Everything in the (app) group needs a signed-in user; onDeny sends guests to /login. */
export const guard: Guard = ({ locals }) => !!locals.user;
