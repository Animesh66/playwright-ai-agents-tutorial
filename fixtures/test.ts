import { test as base } from '@playwright/test';
import { CartPage } from '../pages/cart-page';
import { CheckoutPage } from '../pages/checkout-page';
import { SearchBox } from '../pages/search-box';
import { ShopPage } from '../pages/shop-page';
import { ShopApi, type Session } from './shop-api';

type Fixtures = {
  session: Session;
  shopPage: ShopPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  searchBox: SearchBox;
};

export const test = base.extend<Fixtures>({
  // A new customer for every test, signed in through the API
  session: async ({ request, page }, use) => {
    const api = new ShopApi(request);
    const session = await api.login(await api.register());
    await page.addInitScript(({ token, user }) => {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    }, session);
    await use(session);
  },
  shopPage: async ({ page }, use) => use(new ShopPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  searchBox: async ({ page }, use) => use(new SearchBox(page)),
});

export { expect } from '@playwright/test';
