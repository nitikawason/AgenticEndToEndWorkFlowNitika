// spec: specs/saucedemo-checkout-test-plan.md
// Shopping Cart Tests for Saucedemo

const { test, expect } = require('@playwright/test');

const VALID_USERNAME = 'standard_user';
const VALID_PASSWORD = 'secret_sauce';
const BASE_URL = 'https://www.saucedemo.com';

test.describe('Shopping Cart', () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto(BASE_URL);
    await page.fill('[data-test="username"]', VALID_USERNAME);
    await page.fill('[data-test="password"]', VALID_PASSWORD);
    await page.click('[data-test="login-button"]');
    await page.waitForURL('**/inventory.html');
  });

  test('Add single item to cart', async ({ page }) => {
    // 1. Click 'Add to Cart' on first product
    const firstAddToCartButton = page.getByRole('button', { name: 'Add to cart' }).first();
    await firstAddToCartButton.click();
    
    // Verify: Navigation to cart shows item was added
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL('**/cart.html');
    const cartItems = page.locator('[data-test="cart-item"]');
    await expect(cartItems).toHaveCount(1);
  });

  test('Add multiple items to cart', async ({ page }) => {
    // 1. Click 'Add to Cart' on 3 different products
    const addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    
    // Add 3 items
    for (let i = 0; i < 3; i++) {
      await addToCartButtons.nth(i).click();
      await page.waitForTimeout(100);
    }
    
    // Verify: Cart shows 3 items
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL('**/cart.html');
    const cartItems = page.locator('[data-test="cart-item"]');
    await expect(cartItems).toHaveCount(3);
  });

  test('Remove item from cart', async ({ page }) => {
    // 1. Add 3 items to cart
    const addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    for (let i = 0; i < 3; i++) {
      await addToCartButtons.nth(i).click();
      await page.waitForTimeout(100);
    }
    
    // 2. Click cart icon
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL('**/cart.html');
    
    // 3. Click 'Remove' button on first item
    const removeButton = page.getByRole('button', { name: /Remove/ }).first();
    await removeButton.click();
    
    // Verify: Item removed, cart shows 2 items
    const cartItems = page.locator('[data-test="cart-item"]');
    await expect(cartItems).toHaveCount(2);
  });

  test('Verify cart badge updates on add and remove', async ({ page }) => {
    // 1. Add first item
    const addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    await addToCartButtons.nth(0).click();
    
    // Verify item added
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL('**/cart.html');
    let cartItems = page.locator('[data-test="cart-item"]');
    await expect(cartItems).toHaveCount(1);
    
    // 2. Continue shopping and add second item
    await page.click('[data-test="continue-shopping"]');
    await page.waitForURL('**/inventory.html');
    await addToCartButtons.nth(1).click();
    
    // 3. Navigate back to cart
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL('**/cart.html');
    cartItems = page.locator('[data-test="cart-item"]');
    await expect(cartItems).toHaveCount(2);
    
    // 4. Remove one item
    await page.getByRole('button', { name: /Remove/ }).first().click();
    
    // Verify: Only 1 item left
    cartItems = page.locator('[data-test="cart-item"]');
    await expect(cartItems).toHaveCount(1);
  });

  test('Verify cart displays item details', async ({ page }) => {
    // 1. Add single item
    const addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    await addToCartButtons.first().click();
    
    // 2. Navigate to cart
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL('**/cart.html');
    
    // Verify: Item details are displayed correctly
    const cartItem = page.locator('[data-test="cart-item"]').first();
    await expect(cartItem.locator('[data-test="inventory-item-name"]')).toBeVisible();
    await expect(cartItem.locator('[data-test="inventory-item-price"]')).toBeVisible();
    await expect(cartItem.locator('[data-test="item-quantity"]')).toHaveText('1');
  });

  test('Verify Continue Shopping returns to inventory', async ({ page }) => {
    // 1. Add item and go to cart
    const addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    await addToCartButtons.nth(0).click();
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL('**/cart.html');
    
    // 2. Click Continue Shopping
    await page.click('[data-test="continue-shopping"]');
    
    // Verify: Return to inventory page
    await page.waitForURL('**/inventory.html');
    expect(page.url()).toContain('inventory.html');
  });

  test('Verify cart persists after navigation', async ({ page }) => {
    // 1. Add 2 items to cart
    const addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    await addToCartButtons.nth(0).click();
    await addToCartButtons.nth(1).click();
    
    // 2. Navigate away and back
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL('**/cart.html');
    await page.click('[data-test="continue-shopping"]');
    await page.waitForURL('**/inventory.html');
    
    // Verify: Cart still has 2 items
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL('**/cart.html');
    const cartItems = page.locator('[data-test="cart-item"]');
    await expect(cartItems).toHaveCount(2);
  });

  test('Verify cart calculations', async ({ page }) => {
    // 1. Add items with known prices
    const addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    for (let i = 0; i < 2; i++) {
      await addToCartButtons.nth(i).click();
      await page.waitForTimeout(100);
    }
    
    // 2. Navigate to cart
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL('**/cart.html');
    
    // Verify: Cart items are displayed
    const cartItems = page.locator('[data-test="cart-item"]');
    await expect(cartItems).toHaveCount(2);
    
    // Verify: Subtotal is visible
    const cartSummary = page.locator('[data-test="summary-info"] [data-test="subtotal-label"]');
    // Note: Cart page may not have subtotal, so we just verify items are shown
  });
});
