import { expect, test } from '@playwright/test';
import { expectForbidden, signIn } from './helpers.ts';

test.describe('signed out', () => {
	test('public pages are open', async ({ page }) => {
		await page.goto('/');
		await expect(page.getByRole('heading', { name: 'svelte-guard demo' })).toBeVisible();
		await expect(page.getByTestId('session')).toContainText('Signed out');
	});

	test('a guarded page sends guests to /login and back after signing in', async ({ page }) => {
		await page.goto('/admin?tab=users');
		await expect(page).toHaveURL('/login?next=%2Fadmin%3Ftab%3Dusers');

		await page.getByRole('link', { name: 'Bob', exact: true }).click();
		await expect(page).toHaveURL('/admin?tab=users');
		await expect(page.getByRole('heading', { name: 'Admin' })).toBeVisible();
	});

	test('every page in the (app) group needs a session', async ({ page }) => {
		for (const path of ['/dashboard', '/admin', '/admin/billing', '/labs', '/users/1']) {
			await page.goto(path);
			await expect(page).toHaveURL(`/login?next=${encodeURIComponent(path)}`);
		}
	});

	test('unknown URLs still get a 404', async ({ page }) => {
		const response = await page.goto('/does-not-exist');
		expect(response?.status()).toBe(404);
	});
});

test.describe('signed in', () => {
	test('the login page is guest only', async ({ page }) => {
		await signIn(page, 'Dave');
		await page.goto('/login');
		await expect(page).toHaveURL('/dashboard');
		await expect(page.getByText('Welcome back, Dave.')).toBeVisible();
	});

	test('a role guard keeps plain users out of /admin', async ({ page }) => {
		await signIn(page, 'Dave');
		const response = await page.goto('/admin');
		expect(response?.status()).toBe(403);
		await expectForbidden(page);
	});

	test('a child guard is stricter than its parent', async ({ page }) => {
		await signIn(page, 'Bob');
		await page.goto('/admin');
		await expect(page.getByRole('heading', { name: 'Admin' })).toBeVisible();
		await page.goto('/admin/billing');
		await expectForbidden(page);
	});

	test('owners pass every role guard', async ({ page }) => {
		await signIn(page, 'Alice');
		await page.goto('/admin/billing');
		await expect(page.getByRole('heading', { name: 'Billing' })).toBeVisible();
	});

	test('the (beta) group guard checks the feature flag', async ({ page }) => {
		await signIn(page, 'Carol');
		await page.goto('/labs');
		await expect(page.getByRole('heading', { name: 'Labs' })).toBeVisible();

		await signIn(page, 'Dave');
		await page.goto('/labs');
		await expectForbidden(page);
	});

	test('the ownership guard allows your own profile and admins', async ({ page }) => {
		await signIn(page, 'Dave');
		await page.goto('/users/4');
		await expect(page.getByRole('heading', { name: 'Dave' })).toBeVisible();
		await page.goto('/users/3');
		await expectForbidden(page);

		await signIn(page, 'Bob');
		await page.goto('/users/3');
		await expect(page.getByRole('heading', { name: 'Carol' })).toBeVisible();
	});

	test('signing in ignores a `next` that points to another site', async ({ page }) => {
		await page.goto('/auth/sign-in?as=4&next=//example.com');
		await expect(page).toHaveURL('/dashboard');
	});
});

test.describe('client-side navigation', () => {
	test('guards run on the data request of a client-side navigation', async ({ page }) => {
		await signIn(page, 'Dave');
		await page.goto('/');

		const data = page.waitForResponse((response) => response.url().includes('/admin/__data.json'));
		await page.getByRole('navigation').getByRole('link', { name: 'Admin' }).click();
		expect((await data).status()).toBe(403);
		await expectForbidden(page);
	});

	test('allowed client-side navigations stay in the app', async ({ page }) => {
		await signIn(page, 'Bob');
		await page.goto('/');
		await page.evaluate(() => Object.assign(window, { noReload: true }));

		await page.getByRole('navigation').getByRole('link', { name: 'Admin' }).click();
		await expect(page.getByRole('heading', { name: 'Admin' })).toBeVisible();
		expect(await page.evaluate(() => 'noReload' in window)).toBe(true);
	});

	test('a session that ends in the background is caught on the next click', async ({
		page,
		context
	}) => {
		await signIn(page, 'Bob');
		await page.goto('/dashboard');
		await context.clearCookies();

		await page.getByRole('navigation').getByRole('link', { name: 'Admin' }).click();
		await expect(page).toHaveURL('/login?next=%2Fadmin');
	});
});
