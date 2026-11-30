import type { Guard } from '#lib';

/** Feature flag: the (beta) group adds no URL segment, only this check. */
export const guard: Guard = ({ locals }) => !!locals.user?.beta;
