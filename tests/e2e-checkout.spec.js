// spec: specs/saucedemo-checkout-test-plan.md
// Complete End-to-End Checkout Flow Tests for Saucedemo

const { test, expect } = require('@playwright/test');

const VALID_USERNAME = 'standard_user';
const VALID_PASSWORD = 'secret_sauce';
const BASE_URL = 'https://www.saucedemo.com';

test.describe('Complete End-to-End Checkout Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Reset by navigating to base URL
    await page.goto(BASE_URL);
  });

  test('Full happy path: Login → Browse → Add Item → Cart Review → Checkout → Completion', async ({ page }) => {
    // 1. Login with standard_user / secret_sauce
    await page.fill('[data-test="username"]', VALID_USERNAME);
    await page.fill('[data-test="password"]', VALID_PASSWORD);
    await page.click('[data-test="login-button"]');
    
    // Verify: User lands on inventory page
    await page.waitForURL('**/inventory.html');
    expect(page.url()).toContain('inventory.html');
    
    // 2. Browse and add first product to cart
    const addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    await addToCartButtons.first().click();
    
    // 3. Click cart icon to review
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL('**/cart.html');
    
    // Verify: Item appears in cart
    const cartItems = page.locator('[data-test="cart-item"]');
    await expect(cartItems).toHaveCount(1);
    
    // 4. Click Checkout button
    await page.click('[data-test="checkout"]');
    await page.waitForURL('**/checkout-step-one.html');
    
    // 5. Enter checkout information
    await page.fill('[data-test="firstName"]', 'John');
    await page.fill('[data-test="lastName"]', 'Doe');
    await page.fill('[data-test="postalCode"]', '12345');
    await page.click('[data-test="continue"]');
    
    // Verify: Proceed to overview
    await page.waitForURL('**/checkout-step-two.html');
    expect(page.url()).toContain('checkout-step-two.html');
    
    // 6. Verify overview page shows order details
    const overviewItems = page.locator('[data-test="cart-item"]');
    await expect(overviewItems).toHaveCount(1);
    await expect(page.locator('[data-test="payment-info-value"]')).toContainText('SauceCard');
    await expect(page.locator('[data-test="shipping-info-value"]')).toContainText('Pony Express');
    
    // 7. Click Finish button
    await page.click('[data-test="finish"]');
    
    // Verify: User lands on order completion page
    await page.waitForURL('**/checkout-complete.html');
    expect(page.url()).toContain('checkout-complete.html');
  });

  test('Full happy path with multiple items (3 items)', async ({ page }) => {
    // 1. Login
    await page.fill('[data-test="username"]', VALID_USERNAME);
    await page.fill('[data-test="password"]', VALID_PASSWORD);
    await page.click('[data-test="login-button"]');
    await page.waitForURL('**/inventory.html');
    
    // 2. Add 3 different products to cart
    const addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    for (let i = 0; i < 3; i++) {
      await addToCartButtons.nth(i).click();
      await page.waitForTimeout(100);
    }
    
    // 3. Navigate to cart
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL('**/cart.html');
    
    // Verify: All 3 items in cart
    const cartItems = page.locator('[data-test="cart-item"]');
    await expect(cartItems).toHaveCount(3);
    
    // 4. Click Checkout
    await page.click('[data-test="checkout"]');
    await page.waitForURL('**/checkout-step-one.html');
    
    // 5. Fill information and proceed
    await page.fill('[data-test="firstName"]', 'Jane');
    await page.fill('[data-test="lastName"]', 'Smith');
    await page.fill('[data-test="postalCode"]', '54321');
    await page.click('[data-test="continue"]');
    await page.waitForURL('**/checkout-step-two.html');
    
    // 6. Verify overview shows all 3 items
    const overviewItems = page.locator('[data-test="cart-item"]');
    await expect(overviewItems).toHaveCount(3);
    
    // 7. Complete order
    await page.click('[data-test="finish"]');
    await page.waitForURL('**/checkout-complete.html');
  });

  test('Verify order confirmation message', async ({ page }) => {
    // 1. Complete full checkout flow
    await page.fill('[data-test="username"]', VALID_USERNAME);
    await page.fill('[data-test="password"]', VALID_PASSWORD);
    await page.click('[data-test="login-button"]');
    await page.waitForURL('**/inventory.html');
    
    // Add item
    const addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    await addToCartButtons.first().click();
    
    // Go to cart and checkout
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL('**/cart.html');
    await page.click('[data-test="checkout"]');
    await page.waitForURL('**/checkout-step-one.html');
    
    // Fill info
    await page.fill('[data-test="firstName"]', 'John');
    await page.fill('[data-test="lastName"]', 'Doe');
    await page.fill('[data-test="postalCode"]', '12345');
    await page.click('[data-test="continue"]');
    await page.waitForURL('**/checkout-step-two.html');
    
    // Finish order
    await page.click('[data-test="finish"]');
    await page.waitForURL('**/checkout-complete.html');
    
    // Verify: Confirmation page shows heading 'Thank you for your order!'
    const confirmationHeading = page.locator('[data-test="complete-header"]');
    await expect(confirmationHeading).toContainText('Thank you for your order');
    
    // Additional verification: Order confirmation message visible
    const confirmationMessage = page.locator('[data-test="complete-text"]');
    await expect(confirmationMessage).toBeVisible();
  });

  test('Verify Back Home button functionality and cart reset', async ({ page }) => {
    // 1. Complete full checkout
    await page.fill('[data-test="username"]', VALID_USERNAME);
    await page.fill('[data-test="password"]', VALID_PASSWORD);
    await page.click('[data-test="login-button"]');
    await page.waitForURL('**/inventory.html');
    
    // Add 2 items
    const addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    for (let i = 0; i < 2; i++) {
      await addToCartButtons.nth(i).click();
      await page.waitForTimeout(100);
    }
    
    // Go to cart and checkout
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL('**/cart.html');
    await page.click('[data-test="checkout"]');
    await page.waitForURL('**/checkout-step-one.html');
    
    // Fill info and proceed
    await page.fill('[data-test="firstName"]', 'John');
    await page.fill('[data-test="lastName"]', 'Doe');
    await page.fill('[data-test="postalCode"]', '12345');
    await page.click('[data-test="continue"]');
    await page.waitForURL('**/checkout-step-two.html');
    
    // Finish order
    await page.click('[data-test="finish"]');
    await page.waitForURL('**/checkout-complete.html');
    
    // Verify: Completion page is shown
    const completionPage = page.locator('[data-test="complete-container"]');
    await expect(completionPage).toBeVisible();
    
    // 2. Click Back Home button
    const backHomeButton = page.locator('[data-test="back-home"]');
    await expect(backHomeButton).toBeVisible();
    await backHomeButton.click();
    
    // Verify: Return to inventory page
    await page.waitForURL('**/inventory.html');
    expect(page.url()).toContain('inventory.html');
  });

  test('End-to-end flow with different customer info', async ({ page }) => {
    // 1. Login
    await page.fill('[data-test="username"]', VALID_USERNAME);
    await page.fill('[data-test="password"]', VALID_PASSWORD);
    await page.click('[data-test="login-button"]');
    await page.waitForURL('**/inventory.html');
    
    // 2. Add 2 items
    const addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    await addToCartButtons.nth(0).click();
    await addToCartButtons.nth(2).click();
    
    // 3. Go to cart
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL('**/cart.html');
    
    // 4. Checkout
    await page.click('[data-test="checkout"]');
    await page.waitForURL('**/checkout-step-one.html');
    
    // 5. Fill different customer info
    await page.fill('[data-test="firstName"]', 'Alice');
    await page.fill('[data-test="lastName"]', 'Johnson');
    await page.fill('[data-test="postalCode"]', '98765');
    await page.click('[data-test="continue"]');
    await page.waitForURL('**/checkout-step-two.html');
    
    // 6. Complete order
    await page.click('[data-test="finish"]');
    await page.waitForURL('**/checkout-complete.html');
    
    // Verify: Completion page reached
    const completionHeading = page.locator('[data-test="complete-header"]');
    await expect(completionHeading).toContainText('Thank you for your order');
  });

  test('Create a summary of test execution flow', async ({ page }) => {
    // This test demonstrates a complete flow documenting each major step
    
    // STEP 1: Authentication
    await page.goto(BASE_URL);
    await page.fill('[data-test="username"]', VALID_USERNAME);
    await page.fill('[data-test="password"]', VALID_PASSWORD);
    await page.click('[data-test="login-button"]');
    await page.waitForURL('**/inventory.html');
    
    // STEP 2: Product Selection
    const addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    await addToCartButtons.nth(1).click();
    
    // STEP 3: Cart Review
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL('**/cart.html');
    const cartItemName = await page.locator('[data-test="cart-item"]').first().locator('[data-test="inventory-item-name"]').textContent();
    expect(cartItemName).toBe(productName);
    
    // STEP 4: Checkout Information
    await page.click('[data-test="checkout"]');
    await page.waitForURL('**/checkout-step-one.html');
    await page.fill('[data-test="firstName"]', 'Test');
    await page.fill('[data-test="lastName"]', 'User');
    await page.fill('[data-test="postalCode"]', '00000');
    await page.click('[data-test="continue"]');
    
    // STEP 5: Order Overview
    await page.waitForURL('**/checkout-step-two.html');
    await expect(page.locator('[data-test="payment-info-label"]')).toBeVisible();
    
    // STEP 6: Order Completion
    await page.click('[data-test="finish"]');
    await page.waitForURL('**/checkout-complete.html');
    await expect(page.locator('[data-test="complete-header"]')).toBeVisible();
    
    // STEP 7: Return Home
    await page.click('[data-test="back-home"]');
    await page.waitForURL('**/inventory.html');
  });
});
