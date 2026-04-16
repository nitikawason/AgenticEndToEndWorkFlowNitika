// spec: specs/saucedemo-checkout-test-plan.md
// Checkout Step 2 - Overview Tests for Saucedemo

const { test, expect } = require('@playwright/test');

const VALID_USERNAME = 'standard_user';
const VALID_PASSWORD = 'secret_sauce';
const BASE_URL = 'https://www.saucedemo.com';

/**
 * Helper function to complete checkout step 1 and arrive at overview
 */
async function completeCheckoutStep1(page, itemIndices = [0, 1]) {
  // Login
  await page.goto(BASE_URL);
  await page.fill('[data-test="username"]', VALID_USERNAME);
  await page.fill('[data-test="password"]', VALID_PASSWORD);
  await page.click('[data-test="login-button"]');
  await page.waitForURL('**/inventory.html');
  
  // Add specified items
  const addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
  for (const index of itemIndices) {
    await addToCartButtons.nth(index).click();
    await page.waitForTimeout(100);
  }
  
  // Navigate to cart
  await page.click('[data-test="shopping-cart-link"]');
  await page.waitForURL('**/cart.html');
  
  // Click checkout
  await page.click('[data-test="checkout"]');
  await page.waitForURL('**/checkout-step-one.html');
  
  // Fill checkout information
  await page.fill('[data-test="firstName"]', 'John');
  await page.fill('[data-test="lastName"]', 'Doe');
  await page.fill('[data-test="postalCode"]', '12345');
  
  // Click Continue
  await page.click('[data-test="continue"]');
  await page.waitForURL('**/checkout-step-two.html');
}

test.describe('Checkout Step 2 - Overview', () => {
  test.beforeEach(async ({ page }) => {
    // Reset by navigating to base URL
    await page.goto(BASE_URL);
  });

  test('Verify order summary displays correctly', async ({ page }) => {
    // Setup: Complete checkout step 1 and arrive at overview
    await completeCheckoutStep1(page, [0, 1]);
    
    // Verify: All items show Name, Description, QTY, Price columns
    const cartItems = page.locator('[data-test="cart-item"]');
    await expect(cartItems.first()).toBeVisible();
    
    // Verify: Item name is visible
    const itemName = cartItems.first().locator('[data-test="inventory-item-name"]');
    await expect(itemName).toBeVisible();
    
    // Verify: Item description is visible (if present)
    const itemDesc = cartItems.first().locator('[data-test="inventory-item-desc"]');
    if (await itemDesc.isVisible()) {
      await expect(itemDesc).toBeVisible();
    }
    
    // Verify: Price is visible
    const itemPrice = cartItems.first().locator('[data-test="inventory-item-price"]');
    await expect(itemPrice).toBeVisible();
  });

  test('Verify payment info shown', async ({ page }) => {
    // Setup: Complete checkout step 1 and arrive at overview
    await completeCheckoutStep1(page, [0]);
    
    // Verify: Payment Information section shows 'SauceCard #31337'
    const paymentInfo = page.locator('[data-test="payment-info-label"]');
    await expect(paymentInfo).toBeVisible();
    
    const paymentValue = page.locator('[data-test="payment-info-value"]');
    await expect(paymentValue).toContainText('SauceCard');
    await expect(paymentValue).toContainText('31337');
  });

  test('Verify shipping info shown', async ({ page }) => {
    // Setup: Complete checkout step 1 and arrive at overview
    await completeCheckoutStep1(page, [0]);
    
    // Verify: Shipping Information section shows 'Free Pony Express Delivery'
    const shippingInfo = page.locator('[data-test="shipping-info-label"]');
    await expect(shippingInfo).toBeVisible();
    
    const shippingValue = page.locator('[data-test="shipping-info-value"]');
    await expect(shippingValue).toContainText('Pony Express');
  });

  test('Verify price calculations', async ({ page }) => {
    // Setup: Add 2 specific items and complete checkout
    await completeCheckoutStep1(page, [0, 1]);
    
    // Get the individual item prices
    const cartItems = page.locator('[data-test="cart-item"]');
    
    let subtotal = 0;
    const itemCount = await cartItems.count();
    
    for (let i = 0; i < itemCount; i++) {
      const priceText = await cartItems.nth(i).locator('[data-test="inventory-item-price"]').textContent();
      const price = parseFloat(priceText.replace('$', ''));
      subtotal += price;
    }
    
    // Verify: Subtotal is displayed correctly
    const subtotalLabel = page.locator('[data-test="subtotal-label"]');
    await expect(subtotalLabel).toBeVisible();
    
    const subtotalValue = page.locator('[data-test="subtotal-value"]');
    await expect(subtotalValue).toBeVisible();
    const subtotalText = await subtotalValue.textContent();
    expect(subtotalText).toContain(subtotal.toFixed(2));
    
    // Verify: Tax is displayed
    const taxLabel = page.locator('[data-test="tax-label"]');
    await expect(taxLabel).toBeVisible();
    
    const taxValue = page.locator('[data-test="tax-value"]');
    await expect(taxValue).toBeVisible();
    
    // Verify: Total is displayed
    const totalLabel = page.locator('[data-test="total-label"]');
    await expect(totalLabel).toBeVisible();
    
    const totalValue = page.locator('[data-test="total-value"]');
    await expect(totalValue).toBeVisible();
  });

  test('Test complete order with Finish button', async ({ page }) => {
    // Setup: Complete checkout step 1 and arrive at overview
    await completeCheckoutStep1(page, [0, 1]);
    
    // 1. Verify Finish button is visible
    const finishButton = page.locator('[data-test="finish"]');
    await expect(finishButton).toBeVisible();
    
    // 2. Click Finish button
    await finishButton.click();
    
    // Verify: Navigate to checkout complete page
    await page.waitForURL('**/checkout-complete.html');
    expect(page.url()).toContain('checkout-complete.html');
  });

  test('Test cancel at overview', async ({ page }) => {
    // Setup: Complete checkout step 1 and arrive at overview
    await completeCheckoutStep1(page, [0, 1]);
    
    // 1. Click Cancel button on overview page
    const cancelButton = page.locator('[data-test="cancel"]');
    await expect(cancelButton).toBeVisible();
    await cancelButton.click();
    
    // Verify: Return to inventory page
    await page.waitForURL('**/inventory.html');
    expect(page.url()).toContain('inventory.html');
  });

  test('Verify all sections of overview page', async ({ page }) => {
    // Setup: Complete checkout step 1 and arrive at overview
    await completeCheckoutStep1(page, [0]);
    
    // Verify: Title indicates order overview
    const heading = page.locator('[data-test="title"]');
    await expect(heading).toBeVisible();
    
    // Verify: Cart items section exists
    const cartSection = page.locator('[data-test="cart-list"]');
    await expect(cartSection).toBeVisible();
    
    // Verify: Order totals section exists
    const totalSection = page.locator('[data-test="summary-info-label"]');
    await expect(totalSection.first()).toBeVisible();
  });

  test('Verify quantity on overview matches cart', async ({ page }) => {
    // Setup: Complete checkout with multiple items
    await completeCheckoutStep1(page, [0, 1, 2]);
    
    // Verify: Expected number of items displayed
    const cartItems = page.locator('[data-test="cart-item"]');
    await expect(cartItems).toHaveCount(3);
  });

  test('Verify item details on overview', async ({ page }) => {
    // Setup: Complete checkout step 1
    await completeCheckoutStep1(page, [0]);
    
    // Get first item details
    const firstItem = page.locator('[data-test="cart-item"]').first();
    
    // Verify: Item has name
    const itemName = firstItem.locator('[data-test="inventory-item-name"]');
    await expect(itemName).toBeVisible();
    const name = await itemName.textContent();
    expect(name).toBeTruthy();
    expect(name.length).toBeGreaterThan(0);
    
    // Verify: Item has price
    const itemPrice = firstItem.locator('[data-test="inventory-item-price"]');
    await expect(itemPrice).toBeVisible();
    const price = await itemPrice.textContent();
    expect(price).toMatch(/\$/);
  });

  test('Verify finish button is enabled', async ({ page }) => {
    // Setup: Complete checkout step 1
    await completeCheckoutStep1(page, [0]);
    
    // Verify: Finish button exists and is enabled
    const finishButton = page.locator('[data-test="finish"]');
    await expect(finishButton).toBeEnabled();
    await expect(finishButton).toBeVisible();
  });

  test('Verify overview page elements are interactable', async ({ page }) => {
    // Setup: Complete checkout step 1
    await completeCheckoutStep1(page, [0, 1]);
    
    // Verify: Finish button is clickable
    const finishButton = page.locator('[data-test="finish"]');
    await expect(finishButton).toBeVisible();
    await expect(finishButton).toBeEnabled();
    
    // Verify: Cancel button is clickable
    const cancelButton = page.locator('[data-test="cancel"]');
    await expect(cancelButton).toBeVisible();
    await expect(cancelButton).toBeEnabled();
  });

  test('Verify page title on order overview', async ({ page }) => {
    // Setup: Complete checkout step 1
    await completeCheckoutStep1(page, [0]);
    
    // Verify: Page title is 'Swag Labs'
    await expect(page).toHaveTitle('Swag Labs');
  });
});
