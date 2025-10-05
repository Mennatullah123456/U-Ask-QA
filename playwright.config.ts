import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: {
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retry-with-video'
  },
  projects: [
    { name: 'Desktop', use: { browserName: 'chromium' } },
    { name: 'Mobile', use: { ...devices['iPhone 12'] } }
  ]
});