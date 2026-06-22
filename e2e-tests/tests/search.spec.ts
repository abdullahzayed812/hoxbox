import { test, expect } from '@playwright/test';

test.describe('Search', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="email"]', 'test@example.com');
    await page.fill('input[type="password"]', 'password123');
    await page.click('button[type="submit"]');
  });

  test('should display search page', async ({ page }) => {
    await page.goto('/search');
    await expect(page.locator('input[placeholder*="Search"]')).toBeVisible();
  });

  test('should search for series', async ({ page }) => {
    await page.goto('/search');
    await page.fill('input[placeholder*="Search"]', 'Demon');
    await page.waitForTimeout(500); // Debounce
    await expect(page.locator('.search-result')).toBeVisible();
  });

  test('should show no results for unknown query', async ({ page }) => {
    await page.goto('/search');
    await page.fill('input[placeholder*="Search"]', 'xyzabc123nonexistent');
    await page.waitForTimeout(500);
    await expect(page.locator('text=No results found')).toBeVisible();
  });

  test('should save recent searches', async ({ page }) => {
    await page.goto('/search');
    await page.fill('input[placeholder*="Search"]', 'Naruto');
    await page.waitForTimeout(500);
    await page.goto('/search');
    await expect(page.locator('text=Recent Searches')).toBeVisible();
    await expect(page.locator('text=Naruto')).toBeVisible();
  });
});
