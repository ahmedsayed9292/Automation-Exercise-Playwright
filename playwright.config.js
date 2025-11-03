const { devices } = require('@playwright/test');
const config = {
  timeout: 40 * 1000,
  testDir: './tests',
  retries: 0,
  use: {
    headless: false,
    baseURL: process.env.BASE_URL || 'https://automationexercise.com',
    trace: 'on-first-retry',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium', ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { browserName: 'firefox', ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { browserName: 'webkit', ...devices['Desktop Safari'] } },
    { name: 'Mobile_iPhone13', use: { browserName: 'chromium', ...devices['iPhone 13'] } },
  ],
};
module.exports = config;