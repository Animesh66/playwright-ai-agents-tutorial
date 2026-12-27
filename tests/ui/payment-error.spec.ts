import { test, expect } from '../../fixtures/test';
import { testCard } from '../../test-data/card';

test('the customer sees an error page when the order fails', async ({ session, shopPage, cartPage, checkoutPage, page }) => {
  await page.route('**/api/orders', (route) =>
    route.fulfill({ status: 500, json: { message: 'Server error' } }),
  );

  await shopPage.open();
  await shopPage.addToCart('Coffee Maker');
  await shopPage.openCart();
  await cartPage.checkoutButton.click();
  await checkoutPage.pay(testCard());

  await expect(page).toHaveURL(/\/error/);
  await expect(page.getByRole('heading', { name: 'Payment Failed' })).toBeVisible();
  await expect(page.getByText('Failed to place order')).toBeVisible();
});
