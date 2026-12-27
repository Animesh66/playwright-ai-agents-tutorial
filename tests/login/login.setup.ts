import { test as setup, expect } from '@playwright/test';

// Signs in one time and saves the login for all UI tests.
// The login of the shop is valid for one hour, so we make a new one for every test run.
setup('sign in', async ({ page, request }) => {
  const customer = { name: 'Priya Sharma', email: `priya.${crypto.randomUUID()}@example.com`, password: 'Welcome@123' };
  const response = await request.post('http://localhost:3000/api/auth/register', { data: customer });
  expect(response.status()).toBe(201);

  await page.goto('/login');
  await page.getByPlaceholder('you@example.com').fill(customer.email);
  await page.getByPlaceholder('Enter your password').fill(customer.password);
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page.getByText('Hi, Priya Sharma')).toBeVisible();

  await page.context().storageState({ path: '.auth/customer.json' });
});
