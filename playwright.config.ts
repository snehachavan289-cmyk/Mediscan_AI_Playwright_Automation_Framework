import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './src/tests',

  /* Login once and reuse session */
  globalSetup: './src/config/global-setup.ts',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  /* 📊 Reporters */
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list'],
  ],

  use: {
    baseURL: process.env.BASE_URL || 'https://staging.mediscan.ai',

    /* Reuse authenticated state */
    storageState: 'storageState.json',

    /* 📸 Screenshot on failure */
    screenshot: 'only-on-failure',

    /* 🎥 Video on failure */
    video: 'retain-on-failure',

    /* 🧵 Trace on first retry */
    trace: 'on-first-retry',
  },

  /* 🌐 Cross-browser execution */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
