import { test, expect } from '@playwright/test';

test('the customer selects the 50 dollar gift card', async ({ page }) => {
  await page.goto('/');

  // The cards are painted on a canvas, so there is no button to find.
  // The position is counted from the canvas, not from the window.
  await page.locator('#cards').click({ position: { x: 450, y: 120 } });

  await expect(page.getByRole('status')).toHaveText('Gift card selected: $50');
});
