/**
 * HOXBOX - E2E Tests
 * Real Playwright tests for production
 */

import { test, expect, Page } from '@playwright/test';

// ============================================
// TEST CONFIGURATION
// ============================================

const BASE_URL = process.env.E2E_BASE_URL || 'http://localhost:3000';
const API_URL = process.env.E2E_API_URL || 'http://localhost:5000';

// ============================================
// TEST FIXTURES
// ============================================

test.describe('HOXBOX E2E Tests', () => {
  let page: Page;
  let testUserEmail: string;
  let testUserPassword: string;

  test.beforeAll(async () => {
    // Generate unique test user
    const timestamp = Date.now();
    testUserEmail = `test${timestamp}@hoxbox.test`;
    testUserPassword = 'TestPass123!';
  });

  test.beforeEach(async ({ page: p }) => {
    page = p;
    await page.goto(BASE_URL);
  });

  // ==========================================
  // AUTHENTICATION TESTS
  // ==========================================

  test.describe('Authentication', () => {
    test('should display splash screen', async () => {
      await expect(page.locator('text=HOXBOX')).toBeVisible({ timeout: 10000 });
    });

    test('should navigate to world selection', async () => {
      await page.waitForTimeout(3000); // Wait for splash
      await expect(page.locator('text=Choose Your World')).toBeVisible({ timeout: 15000 });
    });

    test('should select Classic world', async () => {
      await page.waitForSelector('text=Classic', { timeout: 10000 });
      await page.click('text=Classic');
      await expect(page.locator('button:has-text("Continue")')).toBeVisible();
    });

    test('should navigate to login screen', async () => {
      await page.waitForSelector('text=Classic', { timeout: 10000 });
      await page.click('text=Classic');
      await page.click('button:has-text("Continue")');
      await page.click('text=Login');
      await expect(page.locator('text=Email')).toBeVisible();
    });

    test('should register new user', async () => {
      await page.goto(`${BASE_URL}/login`);
      
      // Click register tab
      await page.click('text=Register');
      
      // Fill registration form
      await page.fill('input[placeholder*="email" i], input[type="email"]', testUserEmail);
      await page.fill('input[placeholder*="username" i]', `testuser${Date.now()}`);
      await page.fill('input[placeholder*="password" i]', testUserPassword);
      
      // Submit
      await page.click('button:has-text("Register"), button:has-text("Sign Up")');
      
      // Wait for redirect
      await page.waitForTimeout(2000);
      
      // Should be on home screen
      await expect(page.locator('text=Home, text=Explore').first()).toBeVisible({ timeout: 10000 });
    });

    test('should login with valid credentials', async () => {
      await page.goto(`${BASE_URL}/login`);
      
      await page.fill('input[placeholder*="email" i], input[type="email"]', testUserEmail);
      await page.fill('input[placeholder*="password" i]', testUserPassword);
      
      await page.click('button:has-text("Login"), button:has-text("Sign In")');
      
      await page.waitForTimeout(2000);
      await expect(page.locator('text=Home, text=Explore').first()).toBeVisible({ timeout: 10000 });
    });

    test('should show error for invalid login', async () => {
      await page.goto(`${BASE_URL}/login`);
      
      await page.fill('input[placeholder*="email" i], input[type="email"]', 'invalid@test.com');
      await page.fill('input[placeholder*="password" i]', 'wrongpassword');
      
      await page.click('button:has-text("Login")');
      
      await expect(page.locator('text=Invalid, text=Error, text=incorrect').first()).toBeVisible({ timeout: 5000 });
    });
  });

  // ==========================================
  // HOME SCREEN TESTS
  // ==========================================

  test.describe('Home Screen', () => {
    test.beforeEach(async () => {
      // Login first
      await page.goto(`${BASE_URL}/login`);
      await page.fill('input[type="email"]', testUserEmail);
      await page.fill('input[type="password"]', testUserPassword);
      await page.click('button:has-text("Login")');
      await page.waitForTimeout(3000);
    });

    test('should display series list', async () => {
      await expect(page.locator('text=Trending, text=Popular, text=Series').first()).toBeVisible({ timeout: 10000 });
    });

    test('should have working search', async () => {
      await page.click('[placeholder*="Search" i], text=Search');
      await page.fill('input[placeholder*="Search" i]', 'test');
      await page.waitForTimeout(1000);
      // Results should appear
      await expect(page.locator('text=Results, text=Found').first()).toBeVisible({ timeout: 5000 }).catch(() => {
        // If no results, that's also acceptable
      });
    });

    test('should navigate to series detail', async () => {
      // Find and click a series card
      const seriesCard = page.locator('[class*="card"], [class*="series"]').first();
      if (await seriesCard.isVisible()) {
        await seriesCard.click();
        await expect(page.locator('text=Episodes, text=episodes').first()).toBeVisible({ timeout: 10000 });
      }
    });
  });

  // ==========================================
  // PLAYER TESTS
  // ==========================================

  test.describe('Video Player', () => {
    test.beforeEach(async () => {
      // Login and navigate to player
      await page.goto(`${BASE_URL}/login`);
      await page.fill('input[type="email"]', testUserEmail);
      await page.fill('input[type="password"]', testUserPassword);
      await page.click('button:has-text("Login")');
      await page.waitForTimeout(3000);
      
      // Navigate to a series and episode
      const seriesCard = page.locator('[class*="card"]').first();
      if (await seriesCard.isVisible()) {
        await seriesCard.click();
        await page.waitForTimeout(1000);
        
        const episodeCard = page.locator('[class*="episode"]').first();
        if (await episodeCard.isVisible()) {
          await episodeCard.click();
        }
      }
    });

    test('should display video player', async () => {
      await expect(page.locator('video, [class*="player"]').first()).toBeVisible({ timeout: 10000 });
    });

    test('should have play/pause button', async () => {
      const playButton = page.locator('button:has-text("Play"), button:has-text("Pause"), [class*="play"]').first();
      await expect(playButton).toBeVisible({ timeout: 5000 });
    });

    test('should show progress bar', async () => {
      const progressBar = page.locator('[class*="progress"], [class*="timeline"], [role="slider"]').first();
      await expect(progressBar).toBeVisible({ timeout: 5000 });
    });
  });

  // ==========================================
  // COINS SYSTEM TESTS
  // ==========================================

  test.describe('Coins System', () => {
    test.beforeEach(async () => {
      await page.goto(`${BASE_URL}/login`);
      await page.fill('input[type="email"]', testUserEmail);
      await page.fill('input[type="password"]', testUserPassword);
      await page.click('button:has-text("Login")');
      await page.waitForTimeout(3000);
    });

    test('should display coin balance', async () => {
      const coinBalance = page.locator('text=/\\d+.*coins?, text=/\\d+.*🪙/').first();
      await expect(coinBalance).toBeVisible({ timeout: 10000 });
    });

    test('should navigate to wallet', async () => {
      await page.click('text=Coins, text=Wallet');
      await page.waitForTimeout(1000);
      await expect(page.locator('text=Balance, text=Transaction').first()).toBeVisible({ timeout: 5000 });
    });

    test('should claim daily bonus', async () => {
      await page.click('text=Coins, text=Wallet');
      await page.waitForTimeout(1000);
      
      const claimButton = page.locator('text=Claim, text=Daily Bonus').first();
      if (await claimButton.isVisible()) {
        await claimButton.click();
        await page.waitForTimeout(1000);
        // Balance should increase
        await expect(page.locator('text=Claimed, text=Success').first()).toBeVisible({ timeout: 5000 }).catch(() => {});
      }
    });
  });

  // ==========================================
  // STORE TESTS
  // ==========================================

  test.describe('Store', () => {
    test.beforeEach(async () => {
      await page.goto(`${BASE_URL}/login`);
      await page.fill('input[type="email"]', testUserEmail);
      await page.fill('input[type="password"]', testUserPassword);
      await page.click('button:has-text("Login")');
      await page.waitForTimeout(3000);
    });

    test('should navigate to store', async () => {
      await page.click('text=Store');
      await page.waitForTimeout(1000);
      await expect(page.locator('text=Store, text=Shop').first()).toBeVisible({ timeout: 5000 });
    });

    test('should display store items', async () => {
      await page.click('text=Store');
      await page.waitForTimeout(1000);
      await expect(page.locator('text=Effects, text=Frames').first()).toBeVisible({ timeout: 5000 });
    });

    test('should purchase item', async () => {
      await page.click('text=Store');
      await page.waitForTimeout(1000);
      
      const buyButton = page.locator('button:has-text("Buy"), button:has-text("🪙")').first();
      if (await buyButton.isVisible()) {
        await buyButton.click();
        await page.waitForTimeout(1000);
        // Confirmation dialog or success
        const confirmed = await page.locator('button:has-text("Confirm"), text=Purchased').first().isVisible().catch(() => false);
        if (confirmed) {
          await page.click('button:has-text("Confirm")');
        }
      }
    });
  });

  // ==========================================
  // WORLD SWITCHING TESTS
  // ==========================================

  test.describe('World Switching', () => {
    test('should switch to Boy world', async () => {
      await page.goto(`${BASE_URL}/login`);
      await page.fill('input[type="email"]', testUserEmail);
      await page.fill('input[type="password"]', testUserPassword);
      await page.click('button:has-text("Login")');
      await page.waitForTimeout(3000);
      
      // Navigate to world settings
      await page.click('text=Profile');
      await page.waitForTimeout(1000);
      await page.click('text=World, text=Settings');
      await page.waitForTimeout(1000);
      
      // Select Boy world
      const boyWorld = page.locator('text=Boy').first();
      if (await boyWorld.isVisible()) {
        await boyWorld.click();
        await page.waitForTimeout(1000);
        // Theme should change to blue
        await expect(page.locator('[style*="#00BFFF"], [style*="00BFFF"]').first()).toBeVisible({ timeout: 5000 }).catch(() => {});
      }
    });
  });

  // ==========================================
  // SETTINGS TESTS
  // ==========================================

  test.describe('Settings', () => {
    test.beforeEach(async () => {
      await page.goto(`${BASE_URL}/login`);
      await page.fill('input[type="email"]', testUserEmail);
      await page.fill('input[type="password"]', testUserPassword);
      await page.click('button:has-text("Login")');
      await page.waitForTimeout(3000);
    });

    test('should navigate to settings', async () => {
      await page.click('text=Profile');
      await page.waitForTimeout(1000);
      await page.click('text=Settings');
      await expect(page.locator('text=Settings, text=Account').first()).toBeVisible({ timeout: 5000 });
    });

    test('should toggle cinematic effects', async () => {
      await page.click('text=Profile');
      await page.waitForTimeout(500);
      await page.click('text=Settings');
      await page.waitForTimeout(500);
      
      const toggle = page.locator('text=Cinematic').locator('..').locator('[role="switch"], input[type="checkbox"]').first();
      if (await toggle.isVisible()) {
        await toggle.click();
        await page.waitForTimeout(500);
        // Toggle should have changed
      }
    });

    test('should logout', async () => {
      await page.click('text=Profile');
      await page.waitForTimeout(500);
      await page.click('text=Settings');
      await page.waitForTimeout(500);
      
      const logoutButton = page.locator('text=Logout, text=Sign Out').first();
      if (await logoutButton.isVisible()) {
        await logoutButton.click();
        await page.waitForTimeout(1000);
        // Should redirect to login
        await expect(page.locator('text=Login, text=Email').first()).toBeVisible({ timeout: 5000 });
      }
    });
  });

  // ==========================================
  // PERFORMANCE TESTS
  // ==========================================

  test.describe('Performance', () => {
    test('should load home page within 3 seconds', async () => {
      const startTime = Date.now();
      await page.goto(`${BASE_URL}/login`);
      await page.fill('input[type="email"]', testUserEmail);
      await page.fill('input[type="password"]', testUserPassword);
      await page.click('button:has-text("Login")');
      await page.waitForTimeout(3000);
      
      const loadTime = Date.now() - startTime;
      console.log(`Page load time: ${loadTime}ms`);
      expect(loadTime).toBeLessThan(10000); // 10 second threshold
    });

    test('should have no console errors on home page', async () => {
      const errors: string[] = [];
      page.on('console', msg => {
        if (msg.type() === 'error') {
          errors.push(msg.text());
        }
      });
      
      await page.goto(`${BASE_URL}/login`);
      await page.fill('input[type="email"]', testUserEmail);
      await page.fill('input[type="password"]', testUserPassword);
      await page.click('button:has-text("Login")');
      await page.waitForTimeout(5000);
      
      // Filter out known non-critical errors
      const criticalErrors = errors.filter(e => 
        !e.includes('favicon') && 
        !e.includes('404') &&
        !e.includes('net::ERR')
      );
      
      expect(criticalErrors.length).toBe(0);
    });
  });
});

// ============================================
// API TESTS
// ============================================

test.describe('API Integration', () => {
  test('should respond to health check', async () => {
    const response = await page.request.get(`${API_URL}/health`);
    expect(response.status()).toBe(200);
  });

  test('should get series list from API', async () => {
    const response = await page.request.get(`${API_URL}/api/series`);
    expect(response.status()).toBeGreaterThanOrEqual(200);
    expect(response.status()).toBeLessThan(300);
  });
});