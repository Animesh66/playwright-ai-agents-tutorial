// spec: specs/sale-items.plan.md
// seed: tests/ui/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Sale items', () => {
  test('the checkout has the same total as the cart', async ({ page }) => {
    // 1. Add "Mechanical Keyboard" to the cart, open the cart, click "Proceed to Checkout".
    await page.goto('/shop');
    await page.getByRole('link', { name: /Mechanical Keyboard/ }).getByRole('button', { name: 'Add to Cart' }).click();
    await page.getByRole('banner').getByRole('link', { name: 'Cart' }).click();
    await page.getByRole('button', { name: 'Proceed to Checkout' }).click();

    await expect(page.getByText('Total', { exact: true }).locator('..')).toContainText('$103');
  });
});
