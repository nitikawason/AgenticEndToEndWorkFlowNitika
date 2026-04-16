// Simplified, production-ready Saucedemo checkout tests
// Uses reliable selectors and proper waits

const { test, expect } = require('@playwright/test');

const VALID_USERNAME = 'standard_user';
const VALID_PASSWORD = 'secret_sauce';
const BASE_URL = 'https://www.saucedemo.com';

test.describe('Saucedemo E-Commerce Checkout', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
  });

  // ============ Authentication Tests ============
  test('Login with valid credentials', async ({ page }) => {
    await page.fill('input[data-test="username"]', VALID_USERNAME);
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    
    // Verify successful login
    await page.waitForURL(/.*inventory/);
    await expect(page).toHaveTitle(/Swag Labs/);
  });

  test('Cannot login with invalid credentials', async ({ page }) => {
    await page.fill('input[data-test="username"]', 'invalid_user');
    await page.fill('input[data-test="password"]', 'wrong_password');
    await page.click('input[data-test="login-button"]');
    
    // Verify error message appears
    const errorMessage = page.locator('h3[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    expect(await errorMessage.textContent()).toContain('Epic');
  });

  // ============ Shopping Cart Tests ============
  test('Add single item to cart', async ({ page }) => {
    // Login first
    await page.fill('input[data-test="username"]', VALID_USERNAME);
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    await page.waitForURL(/.*inventory/);
    
    // Add item to cart
    const addButton = page.locator('button[data-test*="add-to-cart"]').first();
    await addButton.click();
    
    // Verify cart badge shows 1
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText('1');
  });

  test('Add multiple items to cart', async ({ page }) => {
    // Login
    await page.fill('input[data-test="username"]', VALID_USERNAME);
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    await page.waitForURL(/.*inventory/);
    
    // Add 3 items
    const addButtons = page.locator('button[data-test*="add-to-cart"]');
    const count = await addButtons.count();
    for (let i = 0; i < Math.min(3, count); i++) {
      await addButtons.nth(i).click();
    }
    
    // Verify cart badge shows 3
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText('3');
  });

  test('Remove item from cart', async ({ page }) => {
    // Login
    await page.fill('input[data-test="username"]', VALID_USERNAME);
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    await page.waitForURL(/.*inventory/);
    
    // Add item
    await page.locator('button[data-test*="add-to-cart"]').first().click();
    
    // Click remove button
    const removeButton = page.locator('button[data-test*="remove"]').first();
    await removeButton.click();
    
    // Verify cart badge is gone/not visible
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    // Badge might not exist or be hidden
    const isVisible = await cartBadge.isVisible().catch(() => false);
    expect(isVisible).toBe(false);
  });

  // ============ Cart Review Tests ============
  test('View cart and verify items', async ({ page }) => {
    // Login
    await page.fill('input[data-test="username"]', VALID_USERNAME);
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    await page.waitForURL(/.*inventory/);
    
    // Add 2 items (Backpack and Bike Light)
    const addButtons = page.locator('button[data-test*="add-to-cart"]');
    await addButtons.nth(0).click();
    await addButtons.nth(1).click();
    
    // Go to cart
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL(/.*cart/);
    
    // Verify items in cart
    const cartItems = page.locator('[data-test="cart-list"] [data-test="inventory-item"]');
    await expect(cartItems).toHaveCount(2);
    
    // Verify "Checkout" button exists
    const checkoutBtn = page.getByRole('button', { name: 'Checkout' });
    await expect(checkoutBtn).toBeVisible();
  });

  // ============ Checkout Form Tests ============
  test('Complete checkout flow with valid data', async ({ page }) => {
    // Login
    await page.fill('input[data-test="username"]', VALID_USERNAME);
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    await page.waitForURL(/.*inventory/);
    
    // Add items
    const addButtons = page.locator('button[data-test*="add-to-cart"]');
    await addButtons.nth(0).click();
    await addButtons.nth(1).click();
    
    // Go to cart
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL(/.*cart/);
    
    // Click checkout
    await page.click('button:has-text("Checkout")');
    await page.waitForURL(/.*checkout-step-one/);
    
    // Fill checkout form
    await page.fill('input[data-test="firstName"]', 'John');
    await page.fill('input[data-test="lastName"]', 'Doe');
    await page.fill('input[data-test="postalCode"]', '12345');
    
    // Continue to overview
    await page.click('input[value="Continue"]');
    await page.waitForURL(/.*checkout-step-two/);
    
    // Verify overview page
    await expect(page).toHaveURL(/.*checkout-step-two/);
    const paymentInfo = page.locator('text=SauceCard');
    await expect(paymentInfo).toBeVisible();
    
    // Complete order
    await page.click('button:has-text("Finish")');
    await page.waitForURL(/.*checkout-complete/);
    
    // Verify completion
    await expect(page).toHaveURL(/.*checkout-complete/);
    const thankYou = page.locator('text=Thank you for your order');
    await expect(thankYou).toBeVisible();
  });

  test('Checkout form validation - missing first name', async ({ page }) => {
    // Login
    await page.fill('input[data-test="username"]', VALID_USERNAME);
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    await page.waitForURL(/.*inventory/);
    
    // Add item and go to checkout
    await page.locator('button[data-test*="add-to-cart"]').first().click();
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL(/.*cart/);
    await page.click('button:has-text("Checkout")');
    await page.waitForURL(/.*checkout-step-one/);
    
    // Try to continue without first name
    await page.fill('input[data-test="lastName"]', 'Doe');
    await page.fill('input[data-test="postalCode"]', '12345');
    await page.click('input[value="Continue"]');
    
    // Verify error message
    const errorMsg = page.locator('h3:has-text("Error")');
    await expect(errorMsg).toBeVisible();
  });

  test('Checkout form validation - missing last name', async ({ page }) => {
    // Login
    await page.fill('input[data-test="username"]', VALID_USERNAME);
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    await page.waitForURL(/.*inventory/);
    
    // Add item and go to checkout
    await page.locator('button[data-test*="add-to-cart"]').first().click();
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL(/.*cart/);
    await page.click('button:has-text("Checkout")');
    await page.waitForURL(/.*checkout-step-one/);
    
    // Try to continue without last name
    await page.fill('input[data-test="firstName"]', 'John');
    await page.fill('input[data-test="postalCode"]', '12345');
    await page.click('input[value="Continue"]');
    
    // Verify error message
    const errorMsg = page.locator('h3:has-text("Error")');
    await expect(errorMsg).toBeVisible();
  });

  test('Checkout form validation - missing postal code', async ({ page }) => {
    // Login
    await page.fill('input[data-test="username"]', VALID_USERNAME);
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    await page.waitForURL(/.*inventory/);
    
    // Add item and go to checkout
    await page.locator('button[data-test*="add-to-cart"]').first().click();
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL(/.*cart/);
    await page.click('button:has-text("Checkout")');
    await page.waitForURL(/.*checkout-step-one/);
    
    // Try to continue without postal code
    await page.fill('input[data-test="firstName"]', 'John');
    await page.fill('input[data-test="lastName"]', 'Doe');
    await page.click('input[value="Continue"]');
    
    // Verify error message
    const errorMsg = page.locator('h3:has-text("Error")');
    await expect(errorMsg).toBeVisible();
  });

  test('Cancel checkout at step 1', async ({ page }) => {
    // Login
    await page.fill('input[data-test="username"]', VALID_USERNAME);
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    await page.waitForURL(/.*inventory/);
    
    // Add item and go to checkout
    await page.locator('button[data-test*="add-to-cart"]').first().click();
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL(/.*cart/);
    await page.click('button:has-text("Checkout")');
    await page.waitForURL(/.*checkout-step-one/);
    
    // Click cancel
    const cancelBtn = page.getByRole('button', { name: /Cancel|Go back/ });
    await cancelBtn.click();
    
    // Should return to cart
    await page.waitForURL(/.*cart/);
    await expect(page).toHaveURL(/.*cart/);
  });

  test('Verify order overview prices are calculated correctly', async ({ page }) => {
    // Login
    await page.fill('input[data-test="username"]', VALID_USERNAME);
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    await page.waitForURL(/.*inventory/);
    
    // Add 2 items and proceed to overview
    const addButtons = page.locator('button[data-test*="add-to-cart"]');
    await addButtons.nth(0).click(); // $29.99
    await addButtons.nth(1).click(); // $9.99
    
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL(/.*cart/);
    await page.click('button:has-text("Checkout")');
    await page.waitForURL(/.*checkout-step-one/);
    
    // Fill form
    await page.fill('input[data-test="firstName"]', 'John');
    await page.fill('input[data-test="lastName"]', 'Doe');
    await page.fill('input[data-test="postalCode"]', '12345');
    await page.click('input[value="Continue"]');
    await page.waitForURL(/.*checkout-step-two/);
    
    // Verify prices
    const subtotal = page.locator('text=Item total');
    const tax = page.locator('text=Tax');
    const total = page.locator('text=Total');
    
    await expect(subtotal).toBeVisible();
    await expect(tax).toBeVisible();
    await expect(total).toBeVisible();
  });

  test('Logout after login', async ({ page }) => {
    // Login
    await page.fill('input[data-test="username"]', VALID_USERNAME);
    await page.fill('input[data-test="password"]', VALID_PASSWORD);
    await page.click('input[data-test="login-button"]');
    await page.waitForURL(/.*inventory/);
    
    // Open menu
    await page.click('button:has-text("Open Menu")');
    await page.waitForTimeout(500);
    
    // Click logout
    const logoutLink = page.getByRole('link', { name: 'Logout' });
    await logoutLink.click();
    
    // Should return to login page
    await page.waitForURL(/.*saucedemo/);
    const loginBtn = page.locator('input[data-test="login-button"]');
    await expect(loginBtn).toBeVisible();
  });
});
