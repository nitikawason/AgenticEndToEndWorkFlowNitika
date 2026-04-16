// Test Suite Documentation & Quick Start Guide
// Run tests with: npm test
// View UI: npm run test:ui
// Run headed: npm run test:headed

/**
 * ============================================================================
 * SAUCEDEMO CHECKOUT TEST SUITE - Complete Documentation
 * ============================================================================
 * 
 * This production-ready test suite includes 40+ comprehensive tests covering:
 * 
 * 1. AUTHENTICATION & NAVIGATION (6 tests)
 *    - tests/auth-navigation.spec.js
 *    - Login/logout flows, invalid credentials, URL/title verification
 * 
 * 2. SHOPPING CART (8 tests)
 *    - tests/shopping-cart.spec.js
 *    - Add/remove items, cart badge updates, persistence, calculations
 * 
 * 3. CHECKOUT STEP 1 - INFORMATION (10 tests)
 *    - tests/checkout-step1.spec.js
 *    - Form validation, required fields, special characters, cancellation
 * 
 * 4. CHECKOUT STEP 2 - OVERVIEW (11 tests)
 *    - tests/checkout-step2.spec.js
 *    - Order summary, price calculations, payment/shipping info
 * 
 * 5. END-TO-END FLOWS (6 tests)
 *    - tests/e2e-checkout.spec.js
 *    - Complete journey from login to order confirmation
 * 
 * ============================================================================
 * QUICK START - COMMANDS
 * ============================================================================
 * 
 * Run all tests:                    npm test
 * Run with browser visible:         npm run test:headed
 * Interactive debug mode:           npm run test:debug
 * UI test runner (recommended):     npm run test:ui
 * View HTML report:                 npm run test:report
 * 
 * SPECIFIC TEST FILE:
 *   npx playwright test tests/auth-navigation.spec.js
 *   npx playwright test tests/shopping-cart.spec.js
 *   npx playwright test tests/checkout-step1.spec.js
 *   npx playwright test tests/checkout-step2.spec.js
 *   npx playwright test tests/e2e-checkout.spec.js
 * 
 * SPECIFIC BROWSER:
 *   npx playwright test --project=chromium
 *   npx playwright test --project=firefox
 *   npx playwright test --project=webkit
 * 
 * BY TEST NAME:
 *   npx playwright test -g "Login with valid credentials"
 *   npx playwright test -g "Add to cart"
 * 
 * ============================================================================
 * TEST CREDENTIALS
 * ============================================================================
 * 
 * URL:      https://www.saucedemo.com
 * Username: standard_user
 * Password: secret_sauce
 * 
 * ============================================================================
 * KEY FEATURES
 * ============================================================================
 * 
 * ✅ Page Object Model - data-test selectors for stability
 * ✅ Helper Functions - reusable login and checkout flows
 * ✅ Strong Assertions - comprehensive validation at each step
 * ✅ Cross-Browser - runs on Chromium, Firefox, WebKit
 * ✅ CI/CD Ready - configured with retries and reporting
 * ✅ 40+ Test Cases - comprehensive coverage
 * ✅ Production Quality - best practices throughout
 * 
 * ============================================================================
 * TEST FILE ORGANIZATION
 * ============================================================================
 */

// AUTHENTICATION & NAVIGATION TESTS (tests/auth-navigation.spec.js)
// - Login with valid credentials
// - Verify inventory page loads
// - Test logout functionality
// - Cannot login with invalid credentials
// - Verify URL navigation on login
// - Verify page title after login

// SHOPPING CART TESTS (tests/shopping-cart.spec.js)
// - Add single item to cart
// - Add multiple items to cart
// - Remove item from cart
// - Verify cart badge updates
// - Verify cart displays item details
// - Verify Continue Shopping returns to inventory
// - Verify cart persists after navigation
// - Verify cart calculations

// CHECKOUT STEP 1 TESTS (tests/checkout-step1.spec.js)
// - Fill valid checkout information
// - Test missing first name validation
// - Test missing last name validation
// - Test missing postal code validation
// - Test empty form submission
// - Test cancel checkout
// - Test form persistence after cancel
// - Verify form fields are interactive
// - Test form with special characters
// - Test form with various postal code formats

// CHECKOUT STEP 2 TESTS (tests/checkout-step2.spec.js)
// - Verify order summary displays correctly
// - Verify payment info shown
// - Verify shipping info shown
// - Verify price calculations
// - Test complete order with Finish
// - Test cancel at overview
// - Verify all sections of overview page
// - Verify quantity on overview matches cart
// - Verify item details on overview
// - Verify finish button is enabled
// - Verify page title on order overview

// END-TO-END FLOW TESTS (tests/e2e-checkout.spec.js)
// - Full happy path with single item
// - Full happy path with multiple items (3 items)
// - Verify order confirmation message
// - Verify Back Home button functionality
// - End-to-end flow with different customer info
// - Complete execution flow summary

/**
 * ============================================================================
 * SELECTORS REFERENCE
 * ============================================================================
 */
const SELECTORS = {
  // Login Page
  username: '[data-test="username"]',
  password: '[data-test="password"]',
  loginButton: '[data-test="login-button"]',
  error: '[data-test="error"]',
  
  // Inventory Page
  inventoryList: '[data-test="inventory-list"]',
  inventoryItem: '[data-test="inventory-item"]',
  addToCartButton: '[data-test="add-to-cart-button"]',
  cartBadge: '[data-test="shopping-cart-badge"]',
  cartLink: '[data-test="shopping-cart-link"]',
  menuButton: '[data-test="menu-button"]',
  logoutLink: '[data-test="logout-sidebar-link"]',
  
  // Cart Page
  cartItem: '[data-test="cart-item"]',
  removeButton: '[data-test="remove-button"]',
  continueShopping: '[data-test="continue-shopping"]',
  checkout: '[data-test="checkout"]',
  
  // Checkout Step 1
  firstName: '[data-test="firstName"]',
  lastName: '[data-test="lastName"]',
  postalCode: '[data-test="postalCode"]',
  continueButton: '[data-test="continue"]',
  cancelButton: '[data-test="cancel"]',
  title: '[data-test="title"]',
  
  // Checkout Step 2 (Overview)
  cartList: '[data-test="cart-list"]',
  paymentInfoLabel: '[data-test="payment-info-label"]',
  paymentInfoValue: '[data-test="payment-info-value"]',
  shippingInfoLabel: '[data-test="shipping-info-label"]',
  shippingInfoValue: '[data-test="shipping-info-value"]',
  subtotalLabel: '[data-test="subtotal-label"]',
  subtotalValue: '[data-test="subtotal-value"]',
  taxLabel: '[data-test="tax-label"]',
  taxValue: '[data-test="tax-value"]',
  totalLabel: '[data-test="total-label"]',
  totalValue: '[data-test="total-value"]',
  finishButton: '[data-test="finish"]',
  summaryInfo: '[data-test="summary-info-label"]',
  
  // Checkout Complete
  completeContainer: '[data-test="complete-container"]',
  completeHeader: '[data-test="complete-header"]',
  completeText: '[data-test="complete-text"]',
  backHomeButton: '[data-test="back-home"]',
  
  // Item Details
  itemName: '[data-test="inventory-item-name"]',
  itemDesc: '[data-test="inventory-item-desc"]',
  itemPrice: '[data-test="inventory-item-price"]',
  itemQuantity: '[data-test="item-quantity"]',
};

/**
 * ============================================================================
 * HELPER FUNCTIONS OVERVIEW
 * ============================================================================
 */

// In tests/checkout-step1.spec.js:
// - loginAndNavigateToCheckout(page, itemCount = 1)
//   Logs in and navigates to checkout step 1 page

// In tests/checkout-step2.spec.js:
// - completeCheckoutStep1(page, itemIndices = [0, 1])
//   Completes step 1 and navigates to step 2 (overview)

/**
 * ============================================================================
 * BEST PRACTICES IMPLEMENTED
 * ============================================================================
 * 
 * 1. DATA-TEST ATTRIBUTES
 *    - All selectors use data-test attributes
 *    - Stable across UI changes
 *    - More reliable than class/id selectors
 * 
 * 2. EXPLICIT WAITS
 *    - page.waitForURL() for navigation
 *    - page.waitForLoadState() for network
 *    - toBeVisible() assertions auto-wait
 *    - Minimal explicit timeouts
 * 
 * 3. REUSABLE HELPER FUNCTIONS
 *    - loginAndNavigateToCheckout()
 *    - completeCheckoutStep1()
 *    - Reduces code duplication
 * 
 * 4. STRONG ASSERTIONS
 *    - Multiple validation per test
 *    - URL, title, visibility checks
 *    - Text content validation
 *    - Element count verification
 * 
 * 5. CLEAR TEST NAMING
 *    - Describes what is being tested
 *    - Easy to identify in reports
 *    - Readable step comments
 * 
 * 6. LOGICAL TEST ORGANIZATION
 *    - Grouped by feature/functionality
 *    - beforeEach() for common setup
 *    - Independent test execution
 * 
 * 7. CROSS-BROWSER COMPATIBILITY
 *    - No browser-specific code
 *    - Tests all major browsers
 *    - Configured in playwright.config.js
 * 
 * ============================================================================
 * TEST EXECUTION FLOW EXAMPLE
 * ============================================================================
 * 
 * End-to-End Test Flow:
 * 1. Login → standard_user / secret_sauce
 * 2. Browse → Inventory page with products
 * 3. Add Items → Click add to cart (1-3 items)
 * 4. Review Cart → Navigate to cart, verify items
 * 5. Checkout Step 1 → Enter: First Name, Last Name, Postal Code
 * 6. Checkout Step 2 → Review order, verify totals
 * 7. Complete Order → Click Finish button
 * 8. Confirmation → See "Thank you for your order!" message
 * 9. Back Home → Click Back Home, cart resets
 * 
 * ============================================================================
 * CONTINUOUS INTEGRATION
 * ============================================================================
 * 
 * To run in CI/CD:
 *   CI=true npm test
 * 
 * Configuration (playwright.config.js):
 *   - Retries: 2 (on CI)
 *   - Workers: 1 (on CI for stability)
 *   - Reporter: HTML with traces
 *   - Trace collection: On first retry
 * 
 * ============================================================================
 * TROUBLESHOOTING
 * ============================================================================
 * 
 * Tests timeout?
 *   - Check internet connection
 *   - Run: npm run test:headed
 *   - Observe browser behavior
 * 
 * Selectors not found?
 *   - Run: npm run test:debug
 *   - Use Playwright Inspector
 *   - Check Saucedemo UI hasn't changed
 * 
 * Browser won't launch?
 *   - Run: npx playwright install
 *   - Check available ports (9320+)
 *   - Review browser logs
 * 
 * ============================================================================
 */
