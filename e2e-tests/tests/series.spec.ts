import { test, expect } from '@playwright/test';

test.describe('Series Detail', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="email"]', 'test@example.com');
    await page.fill('input[type="password"]', 'password123');
    await page.click('button[type="submit"]');
  });

  test('should display series information', async ({ page }) => {
    await page.goto('/series/1');
    await expect(page.locator('.series-title')).toBeVisible();
    await expect(page.locator('.series-description')).toBeVisible();
    await expect(page.locator('text=Episodes')).toBeVisible();
  });

  test('should play episode', async ({ page }) => {
    await page.goto('/series/1');
    await page.click('text=Play');
    await expect(page.locator('.player-container')).toBeVisible();
  });

  test('should list all episodes', async ({ page }) => {
    await page.goto('/series/1');
    await expect(page.locator('.episode-row').first()).toBeVisible();
  });

  test('should show episode details', async ({ page }) => {
    await page.goto('/series/1');
    await page.click('.episode-row >> nth=0');
    await expect(page.locator('.episode-title')).toBeVisible();
  });
});
