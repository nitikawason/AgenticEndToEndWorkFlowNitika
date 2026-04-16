// spec: specs/saucedemo-checkout-test-plan.md
// Authentication & Navigation Tests for Saucedemo

const { test, expect } = require('@playwright/test');

// Test credentials
const VALID_USERNAME = 'standard_user';
const VALID_PASSWORD = 'secret_sauce';
const BASE_URL = 'https://www.saucedemo.com';

test.describe('Authentication & Navigation', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to login page before each test
    await page.goto(BASE_URL);
  });

  test('Login with valid credentials', async ({ page }) => {
    // 1. Enter username
    await page.fill('[data-test="username"]', VALID_USERNAME);
    
    // 2. Enter password
    await page.fill('[data-test="password"]', VALID_PASSWORD);
    
    // 3. Click Login button
    await page.click('[data-test="login-button"]');
    
    // Verify: User lands on inventory page with products displayed
    await expect(page).toHaveURL(/.*inventory/);
    await expect(page.locator('[data-test="inventory-list"]')).toBeVisible();
    const productItems = page.locator('[data-test="inventory-item"]');
    await expect(productItems).not.toHaveCount(0);
  });

  test('Verify inventory page loads after login', async ({ page }) => {
    // 1. Login with valid credentials
    await page.fill('[data-test="username"]', VALID_USERNAME);
    await page.fill('[data-test="password"]', VALID_PASSWORD);
    await page.click('[data-test="login-button"]');
    
    // 2. Wait for inventory page to fully load
    await page.waitForLoadState('domcontentloaded');
    
    // Verify: Inventory items are visible with 'Add to Cart' buttons
    const addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    await expect(addToCartButtons.first()).toBeVisible();
    const itemCount = await addToCartButtons.count();
    expect(itemCount).toBeGreaterThan(0);
  });

  test('Test logout functionality', async ({ page }) => {
    // 1. Login successfully
    await page.fill('[data-test="username"]', VALID_USERNAME);
    await page.fill('[data-test="password"]', VALID_PASSWORD);
    await page.click('[data-test="login-button"]');
    await expect(page).toHaveURL(/.*inventory/);
    
    // 2. Click menu button (hamburger icon)
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.waitForTimeout(300); // Small wait for menu animation
    
    // 3. Click Logout
    await page.locator('[data-test=\"logout-sidebar-link\"]').click();
    
    // Verify: User is redirected to login page
    await expect(page).toHaveURL(BASE_URL);
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  });

  test('Cannot login with invalid credentials', async ({ page }) => {
    // 1. Enter invalid username
    await page.fill('[data-test="username"]', 'invalid_user');
    
    // 2. Enter invalid password
    await page.fill('[data-test="password"]', 'invalid_password');
    
    // 3. Click Login button
    await page.click('[data-test="login-button"]');
    
    // Verify: Error message displayed and user remains on login page
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(page).toHaveURL(BASE_URL);
  });

  test('Verify URL navigation on login', async ({ page }) => {
    // 1. Login with valid credentials
    await page.fill('[data-test="username"]', VALID_USERNAME);
    await page.fill('[data-test="password"]', VALID_PASSWORD);
    await page.click('[data-test="login-button"]');
    
    // Verify: URL contains 'inventory.html'
    await page.waitForURL('**/inventory.html**');
    expect(page.url()).toContain('inventory.html');
  });

  test('Verify page title after login', async ({ page }) => {
    // 1. Login with valid credentials
    await page.fill('[data-test="username"]', VALID_USERNAME);
    await page.fill('[data-test="password"]', VALID_PASSWORD);
    await page.click('[data-test="login-button"]');
    
    // Verify: Page title is 'Swag Labs'
    await expect(page).toHaveTitle('Swag Labs');
  });
});
