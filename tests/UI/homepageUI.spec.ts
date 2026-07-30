import { test, expect } from '@playwright/test';

test('Verify Amazon India home page and capture screenshot', async ({ page }) => {

  await page.goto('https://www.amazon.in/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  // Verify page loaded
  await expect(page).toHaveURL(/amazon\.in/);

  // Verify navigation elements
  await expect(page.locator('#nav-logo')).toBeVisible({ timeout: 15000 });
  await expect(page.locator('#twotabsearchtextbox')).toBeVisible({ timeout: 15000 });
  await expect(page.locator('#nav-search-submit-button')).toBeVisible({ timeout: 15000 });
  await expect(page.locator('#nav-cart')).toBeVisible({ timeout: 15000 });

  // Full page screenshot
  await page.screenshot({
    path: 'screenshots/amazon-homepage.png',
    fullPage: true
  });
});