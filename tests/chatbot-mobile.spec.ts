import { test, expect, devices } from '@playwright/test';
import data from '../test-data.json';

test.use({ viewport: { width: 390, height: 844 } });

test.describe('U-Ask Demo Chatbot - Mobile', () => {
  const APP = 'file://' + __dirname + '/../chatbot-app/index.html';

  test('mobile view loads', async ({ page }) => {
    await page.goto(APP);
    await expect(page.locator('.bot')).toBeVisible();
  });

  test('mobile send english', async ({ page }) => {
    await page.goto(APP);
    const msg = data.en[Math.floor(Math.random()*data.en.length)];
    await page.locator('#chat-input').fill(msg);
    await page.locator('#send-btn').click();
    await expect(page.locator('#messages .user').last()).toContainText(msg);
    await expect(page.locator('#messages .bot').last()).toBeVisible();
  });

  test('mobile send arabic', async ({ page }) => {
    await page.goto(APP);
    await page.locator('#lang-select').selectOption('ar');
    const msg = data.ar[Math.floor(Math.random()*data.ar.length)];
    await page.locator('#chat-input').fill(msg);
    await page.locator('#send-btn').click();
    await expect(page.locator('#messages .user').last()).toContainText(msg);
    await expect(page.locator('#messages .bot').last()).toBeVisible();
  });
});
