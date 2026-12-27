// spec: specs/sale-items.plan.md
// seed: tests/ui/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Sale items', () => {
  test('the cart total uses the sale price, also for two pieces', async ({ page }) => {
    // 1. Add "Mechanical Keyboard" to the cart and open the cart with a click.
    await page.goto('/shop');
    await page.getByRole('link', { name: /Mechanical Keyboard/ }).getByRole('button', { name: 'Add to Cart' }).click();
    await page.getByRole('banner').getByRole('link', { name: 'Cart' }).click();
    await expect(page.getByText('$103 each')).toBeVisible();

    const total = page.getByText('Total', { exact: true }).locator('..');
    expect(await total.textContent()).toContain('$103');

    // 2. Click "+".
    await page.getByRole('button', { name: '+', exact: true }).click();
    expect(await total.textContent()).toContain('$206');
  });
});
