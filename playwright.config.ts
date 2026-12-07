
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: 0,

  workers: process.env.CI ? 1 : 4,

  reporter: [
    ['html', {
      outputFolder: 'playwright-report',
      open: 'never',
    }],
  ],

  outputDir: 'test-results',

  timeout: 45_000,

  expect: {
    timeout: 7_000,
  },

  use: {
    baseURL: 'https://www.saucedemo.com',

    actionTimeout: 10_000,

    navigationTimeout: 30_000,

    screenshot: 'only-on-failure',

    trace: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
