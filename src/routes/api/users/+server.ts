import type { RequestHandler } from './$types.js';
import { USERS } from '../../../demo/users.ts';

export const GET: RequestHandler = () => Response.json(Object.values(USERS));
