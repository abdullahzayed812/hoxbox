import { test, expect } from '@playwright/test';

test.describe('World System', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="email"]', 'test@example.com');
    await page.fill('input[type="password"]', 'password123');
    await page.click('button[type="submit"]');
  });

  test('should display all 4 worlds', async ({ page }) => {
    await page.goto('/world-select');
    await expect(page.locator('text=Classic')).toBeVisible();
    await expect(page.locator('text=Boy World')).toBeVisible();
    await expect(page.locator('text=Girl World')).toBeVisible();
    await expect(page.locator('text=Femboy World')).toBeVisible();
  });

  test('should switch to Boy World', async ({ page }) => {
    await page.goto('/world-select');
    await page.click('text=Boy World');
    await page.click('text=Enter World');
    await expect(page).toHaveURL('/home');
    // Verify theme changed
    await expect(page.locator('.header')).toHaveCSS('background-color', 'rgb(0, 191, 255)');
  });

  test('should switch to Girl World', async ({ page }) => {
    await page.goto('/world-select');
    await page.click('text=Girl World');
    await page.click('text=Enter World');
    await expect(page).toHaveURL('/home');
  });

  test('should switch to Femboy World', async ({ page }) => {
    await page.goto('/world-select');
    await page.click('text=Femboy World');
    await page.click('text=Enter World');
    await expect(page).toHaveURL('/home');
  });

  test('should apply world theme correctly', async ({ page }) => {
    await page.goto('/world-select');
    // Test Classic
    await page.click('text=Classic');
    await expect(page.locator('.theme-primary')).toHaveCSS('background-color', 'rgb(229, 9, 20)');
    
    // Test Boy
    await page.click('text=Boy World');
    await expect(page.locator('.theme-primary')).toHaveCSS('background-color', 'rgb(0, 191, 255)');
    
    // Test Girl
    await page.click('text=Girl World');
    await expect(page.locator('.theme-primary')).toHaveCSS('background-color', 'rgb(255, 105, 180)');
    
    // Test Femboy
    await page.click('text=Femboy World');
    await expect(page.locator('.theme-primary')).toHaveCSS('background-color', 'rgb(218, 112, 214)');
  });
});
