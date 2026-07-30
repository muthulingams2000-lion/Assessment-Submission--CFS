import { test, expect } from '@playwright/test';

test('Verify category navigation from Amazon homepage', async ({ page }) => {

  // Navigate to Amazon India homepage
  await page.goto('https://www.amazon.in/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  // Verify homepage loaded
  await expect(page).toHaveURL(/amazon\.in/);

  // Click on Mobiles category from navigation menu
  await page.getByRole('link', { name: /Mobiles/i }).click();

  // Verify destination page loaded
  await page.waitForLoadState('domcontentloaded');

  await expect(page).toHaveURL(/mobile|phone|electronics/i);

  // Verify category page heading
  await expect(
    page.locator('h1').first()
  ).toBeVisible({ timeout: 15000 });

  // Capture screenshot
  await page.screenshot({
    path: 'screenshots/mobiles-category-page.png',
    fullPage: true
  });

});