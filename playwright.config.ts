import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    ...devices['Desktop Chrome'],
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'ui',
      testDir: 'tests/ui',
      use: { baseURL: 'http://localhost:5173' },
    },
    {
      name: 'canvas',
      testDir: 'tests/canvas',
      use: { baseURL: 'http://localhost:4173' },
      // This server belongs only to this project: --project=ui does not start it (new in Playwright 1.66)
      webServer: {
        command: 'node examples/server.mjs',
        url: 'http://localhost:4173',
        reuseExistingServer: !process.env.CI,
      },
    },
  ],
});
