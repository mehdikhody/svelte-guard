import type { PageServerLoad } from './$types.js';
import { error } from '@sveltejs/kit';
import { USERS } from '../../../../demo/users.ts';

export const load: PageServerLoad = ({ params }) => {
	const profile = USERS[params.id];
	if (!profile) error(404, 'User not found');
	return { profile };
};
