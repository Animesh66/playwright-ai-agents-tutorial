import type { Locator, Page } from '@playwright/test';

export class SearchBox {
  readonly field: Locator;
  readonly results: Locator;

  constructor(page: Page) {
    this.field = page.getByPlaceholder('Search products...');
    // The results have no role, so we start at the field and take the pictures in the list below it
    this.results = this.field.locator('..').getByRole('img');
  }

  result(product: string): Locator {
    return this.field.locator('..').getByText(product, { exact: true });
  }
}
