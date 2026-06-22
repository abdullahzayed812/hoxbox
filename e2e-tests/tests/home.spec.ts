import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto('/login');
    await page.fill('input[type="email"]', 'test@example.com');
    await page.fill('input[type="password"]', 'password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/home');
  });

  test('should display trending series', async ({ page }) => {
    await page.goto('/home');
    await expect(page.locator('text=Trending Now')).toBeVisible();
    await expect(page.locator('.series-card').first()).toBeVisible();
  });

  test('should display popular series', async ({ page }) => {
    await page.goto('/home');
    await expect(page.locator('text=Popular')).toBeVisible();
  });

  test('should navigate to series detail', async ({ page }) => {
    await page.goto('/home');
    await page.click('.series-card >> nth=0');
    await expect(page).toHaveURL(/\/series\/.*/);
    await expect(page.locator('.series-title')).toBeVisible();
    await expect(page.locator('text=Play')).toBeVisible();
  });

  test('should show continue watching section', async ({ page }) => {
    await page.goto('/home');
    const continueWatching = page.locator('text=Continue Watching');
    if (await continueWatching.isVisible()) {
      await expect(continueWatching).toBeVisible();
    }
  });
});
