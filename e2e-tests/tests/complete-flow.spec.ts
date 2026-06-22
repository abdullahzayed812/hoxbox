/**
 * HOXBOX - Complete E2E Test Suite
 * Tests all major user flows
 */

import { test, expect } from '@playwright/test';

// Test Configuration
const BASE_URL = process.env.E2E_BASE_URL || 'http://localhost:3000';

test.describe('HOXBOX E2E Tests', () => {
  
  // ============================================
  // AUTHENTICATION TESTS
  // ============================================
  
  test.describe('Authentication', () => {
    test('should display login screen', async ({ page }) => {
      await page.goto(`${BASE_URL}/login`);
      await expect(page.locator('text=Welcome Back')).toBeVisible();
      await expect(page.locator('input[type="email"]')).toBeVisible();
      await expect(page.locator('input[type="password"]')).toBeVisible();
    });

    test('should login with valid credentials', async ({ page }) => {
      await page.goto(`${BASE_URL}/login`);
      await page.fill('input[type="email"]', 'test@example.com');
      await page.fill('input[type="password"]', 'password123');
      await page.click('button[type="submit"]');
      await expect(page).toHaveURL(/\/home/);
    });

    test('should show error with invalid credentials', async ({ page }) => {
      await page.goto(`${BASE_URL}/login`);
      await page.fill('input[type="email"]', 'invalid@example.com');
      await page.fill('input[type="password"]', 'wrongpassword');
      await page.click('button[type="submit"]');
      await expect(page.locator('text=Login Failed')).toBeVisible();
    });

    test('should register new user', async ({ page }) => {
      await page.goto(`${BASE_URL}/register`);
      await page.fill('input[placeholder="Username"]', 'newuser123');
      await page.fill('input[type="email"]', 'newuser@example.com');
      await page.fill('input[type="password"]', 'SecurePass123!');
      await page.click('button[type="submit"]');
      await expect(page).toHaveURL(/\/home/);
    });
  });

  // ============================================
  // WORLD SELECTION TESTS
  // ============================================
  
  test.describe('World Selection', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`${BASE_URL}`);
    });

    test('should display all 4 worlds', async ({ page }) => {
      await expect(page.locator('text=Boy Universe')).toBeVisible();
      await expect(page.locator('text=Girl Universe')).toBeVisible();
      await expect(page.locator('text=Femboy Universe')).toBeVisible();
      await expect(page.locator('text=Classic Universe')).toBeVisible();
    });

    test('should select Boy Universe', async ({ page }) => {
      await page.click('text=Boy Universe');
      await expect(page.locator('text=CYBER HERO')).toBeVisible();
    });

    test('should select Girl Universe', async ({ page }) => {
      await page.click('text=Girl Universe');
      await expect(page.locator('text=KAWAII FANTASY')).toBeVisible();
    });

    test('should select Femboy Universe', async ({ page }) => {
      await page.click('text=Femboy Universe');
      await expect(page.locator('text=NEKO CYBER')).toBeVisible();
    });
  });

  // ============================================
  // HOME SCREEN TESTS
  // ============================================
  
  test.describe('Home Screen', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`${BASE_URL}/home`);
    });

    test('should display trending series', async ({ page }) => {
      await expect(page.locator('text=Trending Now')).toBeVisible();
      await expect(page.locator('text=Solo Leveling')).toBeVisible();
    });

    test('should display continue watching section', async ({ page }) => {
      await expect(page.locator('text=Continue Watching')).toBeVisible();
    });

    test('should navigate to series detail', async ({ page }) => {
      await page.click('text=Solo Leveling >> nth=0');
      await expect(page).toHaveURL(/\/series\//);
    });

    test('should display search bar', async ({ page }) => {
      await expect(page.locator('input[placeholder*="Search"]')).toBeVisible();
    });
  });

  // ============================================
  // SEARCH TESTS
  // ============================================
  
  test.describe('Search', () => {
    test('should search for series', async ({ page }) => {
      await page.goto(`${BASE_URL}/search`);
      await page.fill('input[placeholder*="Search"]', 'Solo Leveling');
      await page.waitForTimeout(500);
      await expect(page.locator('text=Solo Leveling').first()).toBeVisible();
    });

    test('should show search results', async ({ page }) => {
      await page.goto(`${BASE_URL}/search?q=attack`);
      await expect(page.locator('text=Attack on Titan')).toBeVisible();
    });

    test('should show no results message', async ({ page }) => {
      await page.goto(`${BASE_URL}/search?q=nonexistent123456`);
      await expect(page.locator('text=No results found')).toBeVisible();
    });
  });

  // ============================================
  // PLAYER TESTS
  // ============================================
  
  test.describe('Video Player', () => {
    test('should display video player', async ({ page }) => {
      await page.goto(`${BASE_URL}/player/123`);
      await expect(page.locator('video')).toBeVisible();
    });

    test('should have play/pause button', async ({ page }) => {
      await page.goto(`${BASE_URL}/player/123`);
      await expect(page.locator('button[aria-label="Play"]')).toBeVisible();
    });

    test('should have progress bar', async ({ page }) => {
      await page.goto(`${BASE_URL}/player/123`);
      await expect(page.locator('[role="slider"]')).toBeVisible();
    });

    test('should have fullscreen button', async ({ page }) => {
      await page.goto(`${BASE_URL}/player/123`);
      await expect(page.locator('button[aria-label="Fullscreen"]')).toBeVisible();
    });
  });

  // ============================================
  // WALLET TESTS
  // ============================================
  
  test.describe('Wallet', () => {
    test('should display coin balance', async ({ page }) => {
      await page.goto(`${BASE_URL}/wallet`);
      await expect(page.locator('text=Coins').first()).toBeVisible();
      await expect(page.locator('text=100')).toBeVisible();
    });

    test('should show transaction history', async ({ page }) => {
      await page.goto(`${BASE_URL}/wallet`);
      await expect(page.locator('text=History')).toBeVisible();
    });

    test('should claim daily bonus', async ({ page }) => {
      await page.goto(`${BASE_URL}/wallet`);
      await page.click('text=Daily Bonus');
      await expect(page.locator('text=Claimed').first()).toBeVisible();
    });

    test('should navigate to quest board', async ({ page }) => {
      await page.goto(`${BASE_URL}/wallet`);
      await page.click('text=Quest Board');
      await expect(page).toHaveURL(/\/quest/);
    });
  });

  // ============================================
  // STORE TESTS
  // ============================================
  
  test.describe('Store', () => {
    test('should display store items', async ({ page }) => {
      await page.goto(`${BASE_URL}/store`);
      await expect(page.locator('text=Store').first()).toBeVisible();
    });

    test('should display item categories', async ({ page }) => {
      await page.goto(`${BASE_URL}/store`);
      await expect(page.locator('text=Categories')).toBeVisible();
    });

    test('should purchase item', async ({ page }) => {
      await page.goto(`${BASE_URL}/store`);
      await page.click('button:has-text("Buy"):first');
      await page.click('button:has-text("Confirm")');
      await expect(page.locator('text=Purchased')).toBeVisible();
    });
  });

  // ============================================
  // PROFILE TESTS
  // ============================================
  
  test.describe('Profile', () => {
    test('should display user info', async ({ page }) => {
      await page.goto(`${BASE_URL}/profile`);
      await expect(page.locator('text=Profile').first()).toBeVisible();
    });

    test('should display watch statistics', async ({ page }) => {
      await page.goto(`${BASE_URL}/profile`);
      await expect(page.locator('text=Watch Time')).toBeVisible();
      await expect(page.locator('text=Episodes')).toBeVisible();
    });

    test('should navigate to settings', async ({ page }) => {
      await page.goto(`${BASE_URL}/profile`);
      await page.click('text=Settings');
      await expect(page).toHaveURL(/\/settings/);
    });
  });

  // ============================================
  // NOTIFICATIONS TESTS
  // ============================================
  
  test.describe('Notifications', () => {
    test('should display notifications', async ({ page }) => {
      await page.goto(`${BASE_URL}/notifications`);
      await expect(page.locator('text=Notifications').first()).toBeVisible();
    });

    test('should mark notification as read', async ({ page }) => {
      await page.goto(`${BASE_URL}/notifications`);
      await page.click('[data-notification-id]:first');
      await expect(page.locator('[data-read="true"]').first()).toBeVisible();
    });

    test('should delete notification', async ({ page }) => {
      await page.goto(`${BASE_URL}/notifications`);
      await page.click('[data-notification-id]:first >> button[aria-label="Delete"]');
      await expect(page.locator('text=Notification deleted')).toBeVisible();
    });
  });

  // ============================================
  // QUEST BOARD TESTS
  // ============================================
  
  test.describe('Quest Board', () => {
    test('should display quest board', async ({ page }) => {
      await page.goto(`${BASE_URL}/quest`);
      await expect(page.locator('text=Quest Board').first()).toBeVisible();
    });

    test('should display daily quests', async ({ page }) => {
      await page.goto(`${BASE_URL}/quest`);
      await expect(page.locator('text=Daily').first()).toBeVisible();
    });

    test('should display story quests', async ({ page }) => {
      await page.goto(`${BASE_URL}/quest`);
      await page.click('text=Story');
      await expect(page.locator('text=First Steps')).toBeVisible();
    });

    test('should claim quest reward', async ({ page }) => {
      await page.goto(`${BASE_URL}/quest`);
      await page.click('button:has-text("CLAIM"):first');
      await expect(page.locator('text=Reward Claimed')).toBeVisible();
    });
  });

  // ============================================
  // CHARACTER INTERACTION TESTS
  // ============================================
  
  test.describe('Character Interaction', () => {
    test('should display character', async ({ page }) => {
      await page.goto(`${BASE_URL}/home`);
      await expect(page.locator('[data-character]').first()).toBeVisible();
    });

    test('should trigger hover animation', async ({ page }) => {
      await page.goto(`${BASE_URL}/home`);
      await page.hover('[data-character]');
      await expect(page.locator('[data-emotion="curious"]').first()).toBeVisible();
    });

    test('should trigger touch animation', async ({ page }) => {
      await page.goto(`${BASE_URL}/home`);
      await page.click('[data-character]');
      await expect(page.locator('[data-emotion="happy"]').first()).toBeVisible();
    });
  });

  // ============================================
  // SETTINGS TESTS
  // ============================================
  
  test.describe('Settings', () => {
    test('should display settings page', async ({ page }) => {
      await page.goto(`${BASE_URL}/settings`);
      await expect(page.locator('text=Settings').first()).toBeVisible();
    });

    test('should toggle notifications', async ({ page }) => {
      await page.goto(`${BASE_URL}/settings`);
      await page.click('text=Notifications');
      await page.click('[role="switch"]:first');
      await expect(page.locator('text=Settings saved')).toBeVisible();
    });

    test('should change language', async ({ page }) => {
      await page.goto(`${BASE_URL}/settings`);
      await page.click('text=Language');
      await page.click('text=العربية');
      await expect(page.locator('text=الإعدادات').first()).toBeVisible();
    });
  });

  // ============================================
  // LOGOUT TESTS
  // ============================================
  
  test.describe('Logout', () => {
    test('should logout successfully', async ({ page }) => {
      await page.goto(`${BASE_URL}/home`);
      await page.click('text=Logout');
      await expect(page).toHaveURL(/\/login/);
    });
  });

});

// ============================================
// TEST REPORTS CONFIGURATION
// ============================================

export default {
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results.json' }],
  ],
  use: {
    baseURL: BASE_URL,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
};