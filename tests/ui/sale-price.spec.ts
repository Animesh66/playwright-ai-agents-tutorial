import { test, expect } from '@playwright/test';

test('a sale product shows the old price and the sale price', async ({ page }) => {
  await page.goto('/shop');

  const card = page.getByRole('link', { name: /Mechanical Keyboard/ });
  await expect(card.getByText('SALE', { exact: true })).toBeVisible();
  await expect(card.getByText('$129', { exact: true })).toBeVisible();
  await expect(card.getByText('$103', { exact: true })).toBeVisible();
});
