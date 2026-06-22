import { test, expect } from '@playwright/test';

/**
 * COINS SYSTEM - ENTERTAINMENT ONLY
 * FREE coins earned from watching
 * NO WALLET • NO PAYMENT • NO RECHARGE
 */

test.describe('Entertainment Coins System', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="email"]', 'test@example.com');
    await page.fill('input[type="password"]', 'password123');
    await page.click('button[type="submit"]');
  });

  test('should display coin balance', async ({ page }) => {
    await page.goto('/home');
    await expect(page.locator('.coin-balance')).toBeVisible();
    const balance = await page.locator('.coin-balance').textContent();
    expect(parseInt(balance || '0')).toBeGreaterThanOrEqual(0);
  });

  test('should earn coins from watching', async ({ page }) => {
    // Start watching
    await page.goto('/series/1');
    await page.click('text=Play');
    await page.waitForTimeout(60000); // Watch for 1 minute
    
    // Check if coins increased
    const balance = await page.locator('.coin-balance').textContent();
    expect(parseInt(balance || '0')).toBeGreaterThanOrEqual(10);
  });

  test('should claim daily bonus', async ({ page }) => {
    await page.goto('/store');
    await page.click('text=Earn More');
    await page.click('text=Claim Daily Bonus');
    await expect(page.locator('text=Daily bonus claimed')).toBeVisible();
  });

  test('should not show wallet or recharge options', async ({ page }) => {
    await page.goto('/store');
    // Verify no wallet
    expect(await page.locator('text=Wallet').count()).toBe(0);
    expect(await page.locator('text=Recharge').count()).toBe(0);
    expect(await page.locator('text=Add Coins').count()).toBe(0);
    
    // Verify only earn/spend
    await expect(page.locator('text=Earn More')).toBeVisible();
    await expect(page.locator('text=Buy')).toBeVisible();
  });

  test('should spend coins in store', async ({ page }) => {
    await page.goto('/store');
    const initialBalance = await page.locator('.coin-balance').textContent();
    const initial = parseInt(initialBalance || '0');
    
    // Buy an item
    await page.click('.store-item >> nth=0');
    await page.click('text=Buy');
    
    // Verify balance decreased
    await expect(page.locator('text=Purchase Complete')).toBeVisible();
    const newBalance = await page.locator('.coin-balance').textContent();
    const new = parseInt(newBalance || '0');
    expect(new).toBeLessThan(initial);
  });
});
