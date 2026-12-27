// spec: specs/product-search.plan.md
// seed: tests/ui/seed.spec.ts
import { test, expect } from '../../../fixtures/test';

test.describe('Product search', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('the search starts with the second letter', async ({ searchBox }) => {
    // First prove that the search works, then check that one letter shows nothing
    await searchBox.field.fill('wa');
    await expect(searchBox.results).not.toHaveCount(0);

    await searchBox.field.fill('w');
    await expect(searchBox.results).toHaveCount(0);
  });

  test('small and capital letters find the same products', async ({ searchBox }) => {
    for (const text of ['watch', 'WATCH']) {
      await searchBox.field.fill('');
      await expect(searchBox.results).toHaveCount(0);

      await searchBox.field.fill(text);
      await expect(searchBox.results).toHaveCount(2);
      await expect(searchBox.result('Smart Watch Series 7')).toBeVisible();
    }
  });

  test('the list shows at most 5 products, names first', async ({ searchBox }) => {
    await searchBox.field.fill('co');

    await expect(searchBox.results).toHaveCount(5);
    await expect(searchBox.results.first()).toHaveAttribute('alt', 'Coffee Maker');
  });

  test('a click opens the product and empties the field', async ({ page, searchBox }) => {
    await searchBox.field.fill('coffee maker');
    await searchBox.result('Coffee Maker').click();

    await expect(page).toHaveURL(/\/product\//);
    await expect(page.getByRole('heading', { name: 'Coffee Maker', level: 1 })).toBeVisible();
    await expect(searchBox.field).toHaveValue('');
  });

  test('no list for an unknown product', async ({ page, searchBox }) => {
    await searchBox.field.fill('coffee');
    await expect(searchBox.results).not.toHaveCount(0);

    await searchBox.field.fill('zzz');
    await expect(searchBox.results).toHaveCount(0);
  });
});
