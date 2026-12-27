import { test, expect } from '@playwright/test';

test('one product from a mocked answer', async ({ page }) => {
  await page.route('**/api/products', (route) =>
    route.fulfill({
      json: [{ id: '1', name: 'Test Lamp', price: 10, description: 'Only for this test', image: '', category: 'Test' }],
    }),
  );

  await page.goto('/shop');

  await expect(page.getByRole('heading', { name: 'Test Lamp' })).toBeVisible();
  await expect(page.getByText('1 items')).toBeVisible();
});

test(
  'the shop shows a message when the server has an error',
  { annotation: { type: 'bug', description: 'docs/bugs/BUG-02-empty-shop-on-server-error.md' } },
  async ({ page }) => {
    // Today, the customer sees "0 items" and no message
    test.fail();

    await page.route('**/api/products', (route) =>
      route.fulfill({ status: 500, json: { message: 'Server error' } }),
    );

    await page.goto('/shop');

    await expect(page.getByText(/could not load/i)).toBeVisible();
  },
);
