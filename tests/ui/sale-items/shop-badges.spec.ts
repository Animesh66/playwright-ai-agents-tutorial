// spec: specs/sale-items.plan.md
// seed: tests/ui/seed.spec.ts
import { test, expect } from '../../../fixtures/test';

test.describe('Sale items', () => {
  test('a sale product shows the badge and both prices', async ({ shopPage }) => {
    await shopPage.open();

    const card = shopPage.card('Mechanical Keyboard');
    await expect(card.getByText('SALE', { exact: true })).toBeVisible();
    await expect(card.getByText('$129', { exact: true })).toBeVisible();
    await expect(card.getByText('$103', { exact: true })).toBeVisible();
  });

  test('a normal product shows the badge NEW and one price', async ({ shopPage }) => {
    await shopPage.open();

    const card = shopPage.card('Coffee Maker');
    await expect(card.getByText('NEW', { exact: true })).toBeVisible();
    await expect(card.getByText(/^\$\d+$/)).toHaveText(['$99']);
  });
});
