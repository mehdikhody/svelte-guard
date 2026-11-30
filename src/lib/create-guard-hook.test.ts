import { test, expect } from 'vitest';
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
