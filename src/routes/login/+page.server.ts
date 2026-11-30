import type { PageServerLoad } from './$types.js';
import { USERS } from '../../demo/users.ts';

export const load: PageServerLoad = ({ url }) => ({
	users: Object.values(USERS),
	next: url.searchParams.get('next') ?? ''
});
