// spec: specs/saucedemo-checkout-test-plan.md
// Checkout Step 1 - Information Entry Tests for Saucedemo

const { test, expect } = require('@playwright/test');

const VALID_USERNAME = 'standard_user';
const VALID_PASSWORD = 'secret_sauce';
const BASE_URL = 'https://www.saucedemo.com';

/**
 * Helper function to login and navigate to checkout page
 */
async function loginAndNavigateToCheckout(page, itemCount = 1) {
  // Login
  await page.goto(BASE_URL);
  await page.fill('[data-test="username"]', VALID_USERNAME);
  await page.fill('[data-test="password"]', VALID_PASSWORD);
  await page.click('[data-test="login-button"]');
  await page.waitForURL('**/inventory.html');
  
  // Add items to cart
  const addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
  for (let i = 0; i < itemCount; i++) {
    await addToCartButtons.nth(i).click();
    await page.waitForTimeout(100);
  }
  
  // Navigate to cart
  await page.click('[data-test="shopping-cart-link"]');
  await page.waitForURL('**/cart.html');
  
  // Click checkout
  await page.click('[data-test="checkout"]');
  await page.waitForURL('**/checkout-step-one.html');
}

test.describe('Checkout Step 1 - Information Entry', () => {
  test.beforeEach(async ({ page }) => {
    // Reset by navigating to base URL
    await page.goto(BASE_URL);
  });

  test('Fill valid checkout information', async ({ page }) => {
    // Setup: Add items and navigate to checkout
    await loginAndNavigateToCheckout(page, 2);
    
    // 1. Enter First Name 'John'
    await page.fill('[data-test="firstName"]', 'John');
    
    // 2. Enter Last Name 'Doe'
    await page.fill('[data-test="lastName"]', 'Doe');
    
    // 3. Enter Postal Code '12345'
    await page.fill('[data-test="postalCode"]', '12345');
    
    // 4. Click Continue
    await page.click('[data-test="continue"]');
    
    // Verify: Proceed to Checkout Step Two (Overview page)
    await page.waitForURL('**/checkout-step-two.html');
    expect(page.url()).toContain('checkout-step-two.html');
  });

  test('Test missing first name validation', async ({ page }) => {
    // Setup: Navigate to checkout page
    await loginAndNavigateToCheckout(page, 1);
    
    // 1. Leave First Name empty
    // 2. Enter Last Name 'Doe'
    await page.fill('[data-test="lastName"]', 'Doe');
    
    // 3. Enter Postal Code '12345'
    await page.fill('[data-test="postalCode"]', '12345');
    
    // 4. Click Continue
    await page.click('[data-test="continue"]');
    
    // Verify: Error message 'First Name is required' is displayed
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('First Name');
    
    // Verify: User remains on checkout page
    expect(page.url()).toContain('checkout-step-one.html');
  });

  test('Test missing last name validation', async ({ page }) => {
    // Setup: Navigate to checkout page
    await loginAndNavigateToCheckout(page, 1);
    
    // 1. Enter First Name 'John'
    await page.fill('[data-test="firstName"]', 'John');
    
    // 2. Leave Last Name empty
    
    // 3. Enter Postal Code '12345'
    await page.fill('[data-test="postalCode"]', '12345');
    
    // 4. Click Continue
    await page.click('[data-test="continue"]');
    
    // Verify: Error message 'Last Name is required' is displayed
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Last Name');
    
    // Verify: User remains on checkout page
    expect(page.url()).toContain('checkout-step-one.html');
  });

  test('Test missing postal code validation', async ({ page }) => {
    // Setup: Navigate to checkout page
    await loginAndNavigateToCheckout(page, 1);
    
    // 1. Enter First Name 'John'
    await page.fill('[data-test="firstName"]', 'John');
    
    // 2. Enter Last Name 'Doe'
    await page.fill('[data-test="lastName"]', 'Doe');
    
    // 3. Leave Postal Code empty
    
    // 4. Click Continue
    await page.click('[data-test="continue"]');
    
    // Verify: Error message 'Postal Code is required' is displayed
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Postal Code');
    
    // Verify: User remains on checkout page
    expect(page.url()).toContain('checkout-step-one.html');
  });

  test('Test empty form submission', async ({ page }) => {
    // Setup: Navigate to checkout page
    await loginAndNavigateToCheckout(page, 1);
    
    // Click Continue without entering any data
    await page.click('[data-test="continue"]');
    
    // Verify: Error message is displayed
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    
    // Verify: User remains on checkout page
    expect(page.url()).toContain('checkout-step-one.html');
  });

  test('Test cancel checkout', async ({ page }) => {
    // Setup: Navigate to checkout page
    await loginAndNavigateToCheckout(page, 2);
    
    // 1. Enter some data
    await page.fill('[data-test="firstName"]', 'John');
    
    // 2. Click Cancel button
    await page.click('[data-test="cancel"]');
    
    // Verify: Return to cart page with items still present
    await page.waitForURL('**/cart.html');
    expect(page.url()).toContain('cart.html');
    
    // Verify: Items are preserved
    const cartItems = page.locator('[data-test="cart-item"]');
    await expect(cartItems).toHaveCount(2);
  });

  test('Test form persistence after cancel', async ({ page }) => {
    // Setup: Login and add items
    await page.goto(BASE_URL);
    await page.fill('[data-test="username"]', VALID_USERNAME);
    await page.fill('[data-test="password"]', VALID_PASSWORD);
    await page.click('[data-test="login-button"]');
    await page.waitForURL('**/inventory.html');
    
    // Add items
    const addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    for (let i = 0; i < 2; i++) {
      await addToCartButtons.nth(i).click();
      await page.waitForTimeout(100);
    }
    
    // Navigate to cart and checkout
    await page.click('[data-test="shopping-cart-link"]');
    await page.waitForURL('**/cart.html');
    await page.click('[data-test="checkout"]');
    await page.waitForURL('**/checkout-step-one.html');
    
    // 1. Enter First Name 'John'
    await page.fill('[data-test="firstName"]', 'John');
    
    // 2. Click Cancel
    await page.click('[data-test="cancel"]');
    await page.waitForURL('**/cart.html');
    
    // 3. Click Checkout again
    await page.click('[data-test="checkout"]');
    await page.waitForURL('**/checkout-step-one.html');
    
    // Verify: Form is empty (fresh start)
    const firstNameField = page.locator('[data-test="firstName"]');
    await expect(firstNameField).toHaveValue('');
  });

  test('Verify form fields are focused and interactive', async ({ page }) => {
    // Setup: Navigate to checkout page
    await loginAndNavigateToCheckout(page, 1);
    
    // Verify: All form fields are visible
    const firstNameField = page.locator('[data-test="firstName"]');
    const lastNameField = page.locator('[data-test="lastName"]');
    const postalCodeField = page.locator('[data-test="postalCode"]');
    
    await expect(firstNameField).toBeVisible();
    await expect(lastNameField).toBeVisible();
    await expect(postalCodeField).toBeVisible();
    
    // Verify: Fields are enabled
    await expect(firstNameField).toBeEnabled();
    await expect(lastNameField).toBeEnabled();
    await expect(postalCodeField).toBeEnabled();
  });

  test('Test form with special characters in name', async ({ page }) => {
    // Setup: Navigate to checkout page
    await loginAndNavigateToCheckout(page, 1);
    
    // Enter data with special characters
    await page.fill('[data-test="firstName"]', "Jean-Pierre");
    await page.fill('[data-test="lastName"]', "O'Brien");
    await page.fill('[data-test="postalCode"]', '12345');
    
    // Click Continue
    await page.click('[data-test="continue"]');
    
    // Verify: Form is accepted (special characters in names are valid)
    await page.waitForURL('**/checkout-step-two.html');
    expect(page.url()).toContain('checkout-step-two.html');
  });

  test('Test form with numeric postal code', async ({ page }) => {
    // Setup: Navigate to checkout page
    await loginAndNavigateToCheckout(page, 1);
    
    // Enter valid data with different postal code formats
    await page.fill('[data-test="firstName"]', 'Jane');
    await page.fill('[data-test="lastName"]', 'Smith');
    await page.fill('[data-test="postalCode"]', '90210');
    
    // Click Continue
    await page.click('[data-test="continue"]');
    
    // Verify: Form is accepted
    await page.waitForURL('**/checkout-step-two.html');
    expect(page.url()).toContain('checkout-step-two.html');
  });

  test('Verify page title on checkout step one', async ({ page }) => {
    // Setup: Navigate to checkout page
    await loginAndNavigateToCheckout(page, 1);
    
    // Verify: Page title is 'Swag Labs'
    await expect(page).toHaveTitle('Swag Labs');
    
    // Verify: Heading indicates checkout step
    const heading = page.locator('[data-test="title"]');
    await expect(heading).toContainText('Your Information');
  });
});
