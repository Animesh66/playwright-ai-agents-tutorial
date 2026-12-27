import { test, expect } from '../../fixtures/test';

// The agents run this test first. It gives them a signed-in customer on the shop page,
// and it shows them how a test in this project looks.
test.describe('Sale items', () => {
  test('seed', async ({ session, shopPage, page }) => {
    await shopPage.open();
    await expect(page.getByText(`Hi, ${session.user.name}`)).toBeVisible();
  });
});
