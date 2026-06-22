import { test, expect } from '@playwright/test';

test.describe('Store', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="email"]', 'test@example.com');
    await page.fill('input[type="password"]', 'password123');
    await page.click('button[type="submit"]');
  });

  test('should display store page', async ({ page }) => {
    await page.goto('/store');
    await expect(page.locator('text=Your Coins')).toBeVisible();
    await expect(page.locator('.store-item').first()).toBeVisible();
  });

  test('should filter by category', async ({ page }) => {
    await page.goto('/store');
    await page.click('text=Effects');
    await expect(page.locator('.store-item').first()).toBeVisible();
  });

  test('should purchase item with sufficient coins', async ({ page }) => {
    await page.goto('/store');
    const initialCoins = await page.locator('.coin-balance').textContent();
    await page.click('.store-item >> nth=0');
    await page.click('text=Buy');
    await expect(page.locator('text=Purchase Complete')).toBeVisible();
  });

  test('should show error for insufficient coins', async ({ page }) => {
    await page.goto('/store');
    // Try to buy expensive item with low balance
    await page.click('.store-item >> nth=99'); // Legendary item
    await expect(page.locator('text=Need more')).toBeVisible();
  });
});
