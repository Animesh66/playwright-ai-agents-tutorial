import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly checkoutButton: Locator;
  readonly total: Locator;

  constructor(private readonly page: Page) {
    this.checkoutButton = page.getByRole('button', { name: 'Proceed to Checkout' });
    this.total = page.getByText('Total', { exact: true }).locator('..');
  }

  item(product: string): Locator {
    return this.page.locator('.card').filter({ has: this.page.getByRole('heading', { name: product, exact: true }) });
  }

  async increase(product: string) {
    await this.item(product).getByRole('button', { name: '+' }).click();
  }
}
