import { expect, test } from '@playwright/test';

const as = (token: string) => ({ headers: { Authorization: `Bearer ${token}` } });

// SvelteKit rejects cross-site DELETE/POST without a Content-Type; a browser would send Origin.
const sameOrigin = (token: string) => ({
	headers: { ...as(token).headers, Origin: 'http://localhost:4173' }
});

test('requests without a valid token get 401 JSON', async ({ request }) => {
	for (const options of [{}, as('wrong-token')]) {
		const response = await request.get('/api/users', options);
		expect(response.status()).toBe(401);
		expect(await response.json()).toEqual({ message: 'Unauthorized' });
	}
});

test('a read token can read', async ({ request }) => {
	const list = await request.get('/api/users', as('read-token'));
	expect(list.status()).toBe(200);
	expect(await list.json()).toHaveLength(4);

	const one = await request.get('/api/users/3', as('read-token'));
	expect(await one.json()).toMatchObject({ id: '3', name: 'Carol' });
});

test('the per-method guard needs a write token to delete', async ({ request }) => {
	const denied = await request.delete('/api/users/3', sameOrigin('read-token'));
	expect(denied.status()).toBe(403);
	expect(await denied.json()).toEqual({ message: 'Forbidden' });

	const allowed = await request.delete('/api/users/3', sameOrigin('write-token'));
	expect(allowed.status()).toBe(204);
});

test('guards run before the handler, so a guest never reaches a 404', async ({ request }) => {
	expect((await request.get('/api/users/99')).status()).toBe(401);
	expect((await request.get('/api/users/99', as('read-token'))).status()).toBe(404);
});

test('page sessions do not open the API', async ({ request }) => {
	await request.get('/auth/sign-in?as=1');
	expect((await request.get('/api/users')).status()).toBe(401);
});
