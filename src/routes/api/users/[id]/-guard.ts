import type { Guard } from '#lib';
import type { RequestEvent } from './$types.js';

/** Runs after the /api guard; `params.id` is typed from the route. */
export const guard: Guard<RequestEvent> = ({ params }) => params.id === '43';
