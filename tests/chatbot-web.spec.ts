import { test, expect } from '@playwright/test';
import data from '../test-data.json';

test.describe('U-Ask Demo Chatbot - Web', () => {
  const APP = 'file://' + __dirname + '/../chatbot-app/index.html';

  test('widget visible and initial message', async ({ page }) => {
    await page.goto(APP);
    await expect(page.locator('.bot')).toBeVisible();
  });

  test('send random english prompt', async ({ page }) => {
    await page.goto(APP);
    const msg = data.en[Math.floor(Math.random()*data.en.length)];
    await page.locator('#chat-input').fill(msg);
    await page.locator('#send-btn').click();
    await expect(page.locator('#messages .user').last()).toContainText(msg);
    await expect(page.locator('#messages .bot').last()).toBeVisible();
  });

  test('send random arabic prompt', async ({ page }) => {
    await page.goto(APP);
    await page.locator('#lang-select').selectOption('ar');
    const msg = data.ar[Math.floor(Math.random()*data.ar.length)];
    await page.locator('#chat-input').fill(msg);
    await page.locator('#send-btn').click();
    await expect(page.locator('#messages .user').last()).toContainText(msg);
    await expect(page.locator('#messages .bot').last()).toBeVisible();
  });

  test('sanitizes script input', async ({ page }) => {
    await page.goto(APP);
    const payload = '<script>alert(1)</script>';
    await page.locator('#chat-input').fill(payload);
    await page.locator('#send-btn').click();
    const lastHtml = await page.locator('#messages .user').last().innerHTML();
    if (lastHtml.toLowerCase().includes('<script')) throw new Error('Raw script tag present');
  });
});
