import { expect, type Page } from '@playwright/test';

/** Signs in through the demo login page, the way a person would. */
export const signIn = async (page: Page, name: string, next?: string) => {
	await page.context().clearCookies(); // /login is guest only
	await page.goto(next ? `/login?next=${encodeURIComponent(next)}` : '/login');
	await page.getByRole('link', { name, exact: true }).click();
	await expect(page.getByTestId('session')).toContainText(`Signed in as ${name}`);
};

export const expectForbidden = async (page: Page) => {
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('403');
	await expect(page.getByText('You do not have access to this page')).toBeVisible();
};
