import { test, expect } from '@playwright/test';

test('a signed-in customer sees the sale price in the cart', async ({ page }) => {
  await page.goto('/shop');
  await page.getByRole('link', { name: /Mechanical Keyboard/ }).getByRole('button', { name: 'Add to Cart' }).click();
  // Open the cart with a click. A page reload would empty it.
  await page.getByRole('banner').getByRole('link', { name: 'Cart' }).click();

  await expect(page.getByText('$103 each')).toBeVisible();
});
