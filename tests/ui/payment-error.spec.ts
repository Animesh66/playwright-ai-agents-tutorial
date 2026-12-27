import { test, expect } from '@playwright/test';

test('the customer sees an error page when the order fails', async ({ page }) => {
  await page.route('**/api/orders', (route) =>
    route.fulfill({ status: 500, json: { message: 'Server error' } }),
  );

  await page.goto('/shop');
  await page.getByRole('link', { name: /Coffee Maker/ }).getByRole('button', { name: 'Add to Cart' }).click();
  await page.getByRole('banner').getByRole('link', { name: 'Cart' }).click();
  await page.getByRole('button', { name: 'Proceed to Checkout' }).click();
  await page.getByPlaceholder('1234 5678 9012 3456').fill('4111111111111111');
  await page.getByPlaceholder('John Doe').fill('Priya Sharma');
  await page.getByPlaceholder('MM/YY').fill('12/30');
  await page.getByPlaceholder('123', { exact: true }).fill('123');
  await page.getByRole('button', { name: /Pay \$/ }).click();

  await expect(page).toHaveURL(/\/error/);
  await expect(page.getByRole('heading', { name: 'Payment Failed' })).toBeVisible();
  await expect(page.getByText('Failed to place order')).toBeVisible();
});
