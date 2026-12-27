import { test, expect } from '@playwright/test';

test('the shop is open and shows its products', async ({ page }) => {
  await page.goto('/shop');

  await expect(page.getByRole('heading', { name: 'Shop All Products' })).toBeVisible();
  await expect(page.getByText('40 items')).toBeVisible();
});
