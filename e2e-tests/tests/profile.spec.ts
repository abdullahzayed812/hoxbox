import { test, expect } from '@playwright/test';

test.describe('Profile', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="email"]', 'test@example.com');
    await page.fill('input[type="password"]', 'password123');
    await page.click('button[type="submit"]');
  });

  test('should display profile page', async ({ page }) => {
    await page.goto('/profile');
    await expect(page.locator('.profile-avatar')).toBeVisible();
    await expect(page.locator('.profile-name')).toBeVisible();
  });

  test('should show user stats', async ({ page }) => {
    await page.goto('/profile');
    await expect(page.locator('text=Watched')).toBeVisible();
    await expect(page.locator('text=Coins')).toBeVisible();
    await expect(page.locator('text=Favorites')).toBeVisible();
  });

  test('should switch world', async ({ page }) => {
    await page.goto('/profile');
    await page.click('.world-button >> nth=1'); // Boy World
    await expect(page.locator('.world-selector').locator('text=Boy World')).toBeVisible();
  });

  test('should logout', async ({ page }) => {
    await page.goto('/profile');
    await page.click('text=Logout');
    await expect(page).toHaveURL('/login');
  });
});
