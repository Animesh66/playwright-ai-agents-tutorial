import { test, expect } from '@playwright/test';

// The agents run this test first. The project "login" has already signed in a customer,
// so the agents start on the shop page as "Priya Sharma".
test.describe('Sale items', () => {
  test('seed', async ({ page }) => {
    await page.goto('/shop');
    await expect(page.getByText('Hi, Priya Sharma')).toBeVisible();
  });
});
