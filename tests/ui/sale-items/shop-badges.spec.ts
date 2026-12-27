// spec: specs/sale-items.plan.md
// seed: tests/ui/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Sale items', () => {
  test('a sale product shows the badge and both prices', async ({ page }) => {
    // 1. Open the shop page.
    await page.goto('/shop');

    const card = page.getByRole('link', { name: /Mechanical Keyboard/ });
    await expect(card.getByText('SALE', { exact: true })).toBeVisible();
    await expect(card.getByText('$129', { exact: true })).toBeVisible();
    await expect(card.getByText('$103', { exact: true })).toBeVisible();
  });

  test('a normal product shows the badge NEW and one price', async ({ page }) => {
    // 1. Open the shop page.
    await page.goto('/shop');

    const card = page.getByRole('link', { name: /Coffee Maker/ });
    await expect(card.getByText('NEW', { exact: true })).toBeVisible();
    await expect(card.getByText(/^\$\d+$/)).toHaveText(['$99']);
  });
});
