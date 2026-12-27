import type { Locator, Page } from '@playwright/test';

export class ShopPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/shop');
  }

  // The complete product card is one link
  card(product: string): Locator {
    return this.page.getByRole('link').filter({ has: this.page.getByRole('heading', { name: product, exact: true }) });
  }

  async addToCart(product: string) {
    await this.card(product).getByRole('button', { name: 'Add to Cart' }).click();
  }

  async openCart() {
    await this.page.getByRole('banner').getByRole('link', { name: 'Cart' }).click();
  }
}
