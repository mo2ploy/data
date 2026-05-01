import { test, expect } from '@playwright/test';

test('กรอก ploy ในช่องค้นหา Google', async ({ page }) => {
  await page.goto('https://www.google.com');

  const searchInput = page.locator('[name="q"]');
  await searchInput.click();
  await searchInput.fill('ploy');

  await expect(searchInput).toHaveValue('ploy');
});
