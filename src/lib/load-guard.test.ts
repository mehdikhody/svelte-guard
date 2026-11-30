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
