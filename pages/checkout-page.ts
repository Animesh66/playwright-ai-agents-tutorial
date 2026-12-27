import type { Locator, Page } from '@playwright/test';
import type { Card } from '../test-data/card';

export class CheckoutPage {
  readonly total: Locator;

  constructor(private readonly page: Page) {
    this.total = page.getByText('Total', { exact: true }).locator('..');
  }

  // One line of the order summary, for example "Mechanical Keyboard × 1  $103"
  line(product: string, quantity = 1): Locator {
    return this.page.getByText(`${product} × ${quantity}`).locator('..');
  }

  async pay(card: Card) {
    await this.page.getByPlaceholder('1234 5678 9012 3456').fill(card.number);
    await this.page.getByPlaceholder('John Doe').fill(card.name);
    await this.page.getByPlaceholder('MM/YY').fill(card.expiry);
    await this.page.getByPlaceholder('123', { exact: true }).fill(card.cvv);
    await this.page.getByRole('button', { name: /Pay \$/ }).click();
  }
}
