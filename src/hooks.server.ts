import { createGuardHook } from '#lib';

const guards = import.meta.glob('./routes/**/-guard.*');
export const handle = createGuardHook(guards);
