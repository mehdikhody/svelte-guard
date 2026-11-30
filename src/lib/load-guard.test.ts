import { test, expect } from 'vitest';
import { LoadGuards } from './load-guard.js';

test('LoadGuards collects guards and ignores non-guards', async () => {
	const files: Record<string, () => Promise<any>> = {
		'routes/foo/-guard.ts': async () => ({ guard: async () => true }),
		'routes/bar/-guard.ts': async () => ({ guard: () => false }),
		'routes/-guard.ts': async () => ({ guard: () => true }),
		'routes/skip/file.ts': async () => ({})
	};

	const guards = await LoadGuards(files as any);

	expect(Object.keys(guards).sort()).toEqual(['/', '/bar', '/foo'].sort());
	expect(typeof guards['/foo'].guard).toBe('function');
	expect(await guards['/bar'].guard({} as any)).toBe(false);
});

test('LoadGuards throws when a guard file has no guard export', async () => {
	const files: Record<string, () => Promise<any>> = {
		'routes/admin/-guard.ts': async () => ({ gaurd: () => true })
	};
	await expect(LoadGuards(files as any)).rejects.toThrow('routes/admin/-guard.ts');
});

test('LoadGuards orders guards parent first', async () => {
	const files: Record<string, () => Promise<any>> = {
		'./routes/(app)/admin/-guard.ts': async () => ({ guard: () => true }),
		'./routes/(app)/-guard.ts': async () => ({ guard: () => true }),
		'./routes/-guard.ts': async () => ({ guard: () => true })
	};
	const guards = await LoadGuards(files as any);
	expect(Object.keys(guards)).toEqual(['/', '/(app)', '/(app)/admin']);
});

test('LoadGuards skips test files caught by the glob', async () => {
	let imported = false;
	const files: Record<string, () => Promise<any>> = {
		'routes/foo/-guard.test.ts': async () => {
			imported = true;
			return {};
		}
	};
	expect(await LoadGuards(files as any)).toEqual({});
	expect(imported).toBe(false);
});

test('LoadGuards reads route ids from any glob prefix and file extension', async () => {
	const guard = () => true;
	const guards = await LoadGuards({
		'./routes/a/-guard.js': async () => ({ guard }),
		'/src/routes/b/c/-guard.ts': async () => ({ guard }),
		'routes/(group)/[id]/-guard.mts': async () => ({ guard }),
		'./routes/-guard.ts': async () => ({ guard })
	} as any);
	expect(Object.keys(guards)).toEqual(['/', '/a', '/b/c', '/(group)/[id]']);
});

test('LoadGuards uses the first routes directory in the path', async () => {
	const guards = await LoadGuards({
		'./routes/docs/routes/-guard.ts': async () => ({ guard: () => true })
	} as any);
	expect(Object.keys(guards)).toEqual(['/docs/routes']);
});

test('LoadGuards rejects a guard export that is not a function', async () => {
	await expect(
		LoadGuards({ 'routes/-guard.ts': async () => ({ guard: true }) } as any)
	).rejects.toThrow('must export a `guard` function');
});

test('LoadGuards skips files that are not -guard files', async () => {
	const files = {
		'routes/a/-guard.d.ts': async () => ({}),
		'routes/a/-guards.ts': async () => ({}),
		'routes/a/my-guard.ts': async () => ({}),
		'routes/a/-guard.svelte': async () => ({})
	};
	expect(await LoadGuards(files as any)).toEqual({});
});
