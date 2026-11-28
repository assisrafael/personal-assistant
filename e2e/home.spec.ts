import { expect, test } from '@playwright/test';

test('home page loads with htmx', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('Personal assistant');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Personal assistant');
  expect(await page.evaluate('typeof window.htmx')).not.toBe('undefined');
});
