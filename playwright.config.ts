import { defineConfig, devices } from '@playwright/test';
import type { TestOptions } from './libs/fixtures/aws-secret-agent-shop/baseTest';

export default defineConfig<TestOptions>({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  // Global default values for all projects
  use: {
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    headless: false,
    awsSecretAgentShopBaseUrl: 'http://localhost:8888'
  },

  /* Configure projects for major browsers */
  projects: [
    // Environment Overrides
    //{
    //  name: 'staging',
    //  use: {
    //    awsSecretAgentShopBaseUrl: 'http://localhost:8888'
    //  },
    //},
    //{
    //  name: 'production',
    //  use: {
    //    awsSecretAgentShopBaseUrl: 'http://localhost:8888'
    //  },
    //},

    // Browsers
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    //
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

});
