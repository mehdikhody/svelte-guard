import { createGuardHook } from '#lib';

const guards = import.meta.glob('./routes/**/-guard.{ts,js}');
export const handle = createGuardHook(guards);
