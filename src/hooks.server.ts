import { sequence } from '@sveltejs/kit/hooks';
import { error, redirect } from '@sveltejs/kit';
import { createGuardHook } from '#lib';
import { AuthHook } from './demo/auth.hook.ts';
import { apiScope } from './demo/users.ts';

const GuardHook = createGuardHook(import.meta.glob('./routes/**/-guard.{ts,js}'), {
	onDeny: ({ locals, request, url }, guardId) => {
		// APIs answer with JSON: 401 without a valid token, 403 when the token lacks permission.
		if (guardId.startsWith('/api')) {
			return apiScope(request)
				? Response.json({ message: 'Forbidden' }, { status: 403 })
				: Response.json({ message: 'Unauthorized' }, { status: 401 });
		}
		// Pages: guests go to /login and come back afterwards; signed-in users see the error page.
		if (!locals.user) {
			redirect(303, `/login?next=${encodeURIComponent(url.pathname + url.search)}`);
		}
		error(403, 'You do not have access to this page');
	}
});

// AuthHook sets locals.user, so it must run before the guards.
export const handle = sequence(AuthHook, GuardHook);
