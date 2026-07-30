import { test, expect } from '@playwright/test';

test('Verify Amazon product search functionality', async ({ page }) => {

  const searchTerm = 'laptop';
  await page.goto('https://www.amazon.in/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  await expect(page).toHaveURL(/amazon\.in/);

  // Locate search box and enter product name
  const searchBox = page.locator('#twotabsearchtextbox');
  await expect(searchBox).toBeVisible({ timeout: 15000 });
  await searchBox.fill(searchTerm);
  await page.locator('#nav-search-submit-button').click();

 
  await page.waitForLoadState('domcontentloaded');

  await expect(page).toHaveURL(/s\?.*k=/);
  await expect(
    page.locator('span.a-color-state')
  ).toContainText(searchTerm, { ignoreCase: true });

  // Verify search results are displayed
  await expect(
    page.locator('[data-component-type="s-search-result"]').first()
  ).toBeVisible({ timeout: 15000 });

  
  await page.screenshot({
    path: 'screenshots/laptop-search-results.png',
    fullPage: true
  });

});