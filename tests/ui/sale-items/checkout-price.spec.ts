// spec: specs/sale-items.plan.md
// seed: tests/ui/seed.spec.ts
import { test, expect } from '../../../fixtures/test';

test.describe('Sale items', () => {
  test('the checkout has the same total as the cart', async ({ session, shopPage, cartPage, checkoutPage }) => {
    await shopPage.open();
    await shopPage.addToCart('Mechanical Keyboard');
    await shopPage.openCart();
    await cartPage.checkoutButton.click();

    await expect(checkoutPage.total).toContainText('$103');
  });

  test(
    'the order summary shows the sale price',
    { annotation: { type: 'bug', description: 'docs/bugs/BUG-01-checkout-sale-price.md' } },
    async ({ session, shopPage, cartPage, checkoutPage }) => {
      // The shop shows $129 here. The test is right, and the shop is wrong.
      // When the bug is fixed, this test gets red, and we remove the next line.
      test.fail();

      await shopPage.open();
      await shopPage.addToCart('Mechanical Keyboard');
      await shopPage.openCart();
      await cartPage.checkoutButton.click();

      await expect(checkoutPage.line('Mechanical Keyboard')).toContainText('$103');
    },
  );
});
