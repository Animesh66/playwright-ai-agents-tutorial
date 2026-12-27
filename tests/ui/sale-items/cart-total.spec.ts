// spec: specs/sale-items.plan.md
// seed: tests/ui/seed.spec.ts
import { test, expect } from '../../../fixtures/test';

test.describe('Sale items', () => {
  test('the cart total uses the sale price, also for two pieces', async ({ session, shopPage, cartPage }) => {
    await shopPage.open();
    await shopPage.addToCart('Mechanical Keyboard');
    await shopPage.openCart();

    await expect(cartPage.item('Mechanical Keyboard')).toContainText('$129');
    await expect(cartPage.item('Mechanical Keyboard')).toContainText('$103 each');
    await expect(cartPage.total).toContainText('$103');

    await cartPage.increase('Mechanical Keyboard');
    await expect(cartPage.total).toContainText('$206');
  });
});
