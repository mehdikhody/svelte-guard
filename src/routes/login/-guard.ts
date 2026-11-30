import type { Guard } from '#lib';
import { redirect } from '@sveltejs/kit';

export const guard: Guard = ({ cookies }) => {
	if (cookies.get('session')) redirect(307, '/dashboard');
	return true;
};
