import type { RequestHandler } from './$types.js';

export const GET: RequestHandler = ({ params }) => Response.json({ id: params.id });
