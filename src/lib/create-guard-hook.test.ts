import { test, expect } from 'vitest';
import { error, isHttpError, isRedirect, redirect } from '@sveltejs/kit';
import { createGuardHook } from './index.js';

test('createGuardHook allows access when guard returns true', async () => {
	const files: Record<string, () => Promise<any>> = {
		'routes/foo/-guard.ts': async () => ({ guard: async () => true })
	};

	const handle = createGuardHook(files as any);

	const event: any = { route: { id: '/foo/bar' }, locals: {} };
	let resolved = false;

	const result = await handle({
		event,
		resolve: async () => {
			resolved = true;
			return 'ok';
		}
	} as any);

	expect(resolved).toBe(true);
	expect(result).toBe('ok');
});

test('createGuardHook denies access when guard returns false', async () => {
	const files: Record<string, () => Promise<any>> = {
		'routes/foo/-guard.ts': async () => ({ guard: async () => false })
	};

	const handle = createGuardHook(files as any);

	const event: any = { route: { id: '/foo' }, locals: {} };

	await expect(
		handle({
			event,
			resolve: async () => 'ok'
		} as any)
	).rejects.toThrow();
});

const run = (handle: ReturnType<typeof createGuardHook>, routeId: string | null) =>
	handle({ event: { route: { id: routeId }, locals: {} }, resolve: async () => 'ok' } as any);

test('createGuardHook does not apply a guard to sibling routes sharing a prefix', async () => {
	const handle = createGuardHook({
		'routes/api/-guard.ts': async () => ({ guard: () => false })
	} as any);
	await expect(run(handle, '/apiary')).resolves.toBe('ok');
	await expect(run(handle, '/api')).rejects.toThrow();
	await expect(run(handle, '/api/users')).rejects.toThrow();
});

test('createGuardHook runs parent guards before child guards', async () => {
	const calls: string[] = [];
	const handle = createGuardHook({
		'./routes/(app)/admin/-guard.ts': async () => ({ guard: () => calls.push('admin') > 0 }),
		'./routes/-guard.ts': async () => ({ guard: () => calls.push('root') > 0 })
	} as any);
	await run(handle, '/(app)/admin/settings');
	expect(calls).toEqual(['root', 'admin']);
});

test('createGuardHook loads guard files once across concurrent requests', async () => {
	let loads = 0;
	const handle = createGuardHook({
		'routes/foo/-guard.ts': async () => {
			loads++;
			return { guard: () => true };
		}
	} as any);
	await Promise.all([run(handle, '/foo'), run(handle, '/foo'), run(handle, '/bar')]);
	expect(loads).toBe(1);
});

test('createGuardHook only applies the root guard to unmatched routes', async () => {
	const handle = createGuardHook({
		'routes/foo/-guard.ts': async () => ({ guard: () => false })
	} as any);
	await expect(run(handle, null)).resolves.toBe('ok');
});

test('createGuardHook hands denials to onDeny', async () => {
	const handle = createGuardHook(
		{ 'routes/admin/-guard.ts': async () => ({ guard: () => false }) } as any,
		{ onDeny: (_event, guardId) => new Response(guardId, { status: 401 }) }
	);
	const response = (await run(handle, '/admin/users')) as unknown as Response;
	expect(response.status).toBe(401);
	expect(await response.text()).toBe('/admin');
});

test('createGuardHook stops at the first denying guard and passes its id to onDeny', async () => {
	const ran: string[] = [];
	const handle = createGuardHook(
		{
			'routes/-guard.ts': async () => ({ guard: () => ran.push('/') > 0 }),
			'routes/admin/-guard.ts': async () => ({ guard: () => (ran.push('/admin'), false) }),
			'routes/admin/billing/-guard.ts': async () => ({ guard: () => ran.push('billing') > 0 })
		} as any,
		{ onDeny: async (_event, guardId) => new Response(guardId) }
	);
	const response = (await run(handle, '/admin/billing')) as unknown as Response;
	expect(await response.text()).toBe('/admin');
	expect(ran).toEqual(['/', '/admin']);
});

test('createGuardHook lets errors and redirects thrown by a guard through', async () => {
	const handle = createGuardHook({
		'routes/a/-guard.ts': async () => ({
			guard: () => {
				redirect(307, '/login');
			}
		}),
		'routes/b/-guard.ts': async () => ({
			guard: () => {
				error(401, 'Sign in first');
			}
		})
	} as any);
	await expect(run(handle, '/a')).rejects.toSatisfy(
		(e) => isRedirect(e) && e.location === '/login'
	);
	await expect(run(handle, '/b')).rejects.toSatisfy((e) => isHttpError(e) && e.status === 401);
});

test('createGuardHook denies with a 403 HttpError by default', async () => {
	const handle = createGuardHook({
		'routes/-guard.ts': async () => ({ guard: () => false })
	} as any);
	await expect(run(handle, '/')).rejects.toSatisfy((e) => isHttpError(e) && e.status === 403);
});

test('createGuardHook passes the request event to the guard and to resolve', async () => {
	let seen: unknown;
	const handle = createGuardHook({
		'routes/-guard.ts': async () => ({ guard: (event: unknown) => ((seen = event), true) })
	} as any);
	const event = { route: { id: '/' }, locals: {} };
	let resolved: unknown;
	await handle({ event, resolve: async (e: unknown) => ((resolved = e), 'ok') } as any);
	expect(seen).toBe(event);
	expect(resolved).toBe(event);
});

test('createGuardHook applies a route group guard to the routes inside it', async () => {
	const handle = createGuardHook({
		'routes/(app)/-guard.ts': async () => ({ guard: () => false })
	} as any);
	await expect(run(handle, '/(app)')).rejects.toThrow();
	await expect(run(handle, '/(app)/dashboard')).rejects.toThrow();
	await expect(run(handle, '/(apple)')).resolves.toBe('ok');
	await expect(run(handle, '/login')).resolves.toBe('ok');
});

test('createGuardHook covers dynamic segments', async () => {
	const handle = createGuardHook({
		'routes/users/[id]/-guard.ts': async () => ({ guard: () => false }),
		'routes/docs/[...rest]/-guard.ts': async () => ({ guard: () => false })
	} as any);
	await expect(run(handle, '/users/[id]/settings')).rejects.toThrow();
	await expect(run(handle, '/docs/[...rest]')).rejects.toThrow();
	await expect(run(handle, '/users')).resolves.toBe('ok');
});

test('createGuardHook retries loading after a failed load', async () => {
	let attempts = 0;
	const handle = createGuardHook({
		'routes/-guard.ts': async () => {
			if (++attempts === 1) throw new Error('boom');
			return { guard: () => true };
		}
	} as any);
	await expect(run(handle, '/')).rejects.toThrow('boom');
	await expect(run(handle, '/')).resolves.toBe('ok');
	expect(attempts).toBe(2);
});

test('createGuardHook fails every request while a guard file is invalid', async () => {
	const handle = createGuardHook({ 'routes/-guard.ts': async () => ({}) } as any);
	await expect(run(handle, '/')).rejects.toThrow('must export a `guard` function');
	await expect(run(handle, '/anything')).rejects.toThrow('must export a `guard` function');
});
