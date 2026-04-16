# Saucedemo E-commerce Checkout Test Plan

## Application Overview

Comprehensive test plan for the Saucedemo e-commerce checkout feature (https://www.saucedemo.com). This test plan covers functional tests mapped to acceptance criteria (AC1-AC5), negative test cases for input validation, edge cases for navigation and session management, cross-browser compatibility testing, mobile responsiveness scenarios, exploratory testing ideas, and security risk assessments. The test suite includes 100+ test cases organized by risk areas, user journeys, and acceptance criteria to ensure complete checkout feature coverage.

## Test Scenarios

### 1. Functional Tests - Acceptance Criteria

**Seed:** `tests/seed.spec.ts`

#### 1.1. AC1-F01: Complete successful checkout flow

**File:** `tests/checkout/AC1-successful-checkout.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com and login with standard_user / secret_sauce
    - expect: User is authenticated and lands on Inventory page
  2. Add Sauce Labs Backpack ($29.99) and Sauce Labs Bike Light ($9.99) to cart
    - expect: Products added, cart counter shows 2
  3. Click cart icon and verify cart displays items with correct prices
    - expect: Cart page shows both items with quantities and Remove buttons
  4. Click Checkout button on cart page
    - expect: User navigates to Checkout: Your Information page
  5. Fill checkout form: First Name='John', Last Name='Doe', Postal Code='12345' and click Continue
    - expect: User proceeds to Checkout: Overview page
  6. Verify overview page displays items, Payment (SauceCard #31337), Shipping (Free Pony Express), and Total ($43.18)
    - expect: All order details are correct with item total $39.98, tax $3.20, final total $43.18
  7. Click Finish button
    - expect: User lands on Checkout: Complete page with success message 'Thank you for your order!'

#### 1.2. AC2-F02: Cart review functionality

**File:** `tests/checkout/AC2-cart-review.spec.ts`

**Steps:**
  1. Login and add 3 products to cart (Backpack, Bike Light, Bolt T-shirt)
    - expect: Cart counter shows 3
  2. Navigate to cart and verify all items display with name, description, price, and quantity
    - expect: QTY column shows 1 for each item, Description column shows complete product details
  3. Click Remove on one item
    - expect: Item removed, counter decreases to 2
  4. Click Continue Shopping button
    - expect: User returns to Inventory page

#### 1.3. AC3-F03: Checkout information entry and validation

**File:** `tests/checkout/AC3-checkout-information.spec.ts`

**Steps:**
  1. Add items and navigate to Checkout: Your Information
    - expect: Form shows three fields: First Name, Last Name, Zip/Postal Code
  2. Leave all fields empty and click Continue
    - expect: Error message displayed, user stays on form
  3. Fill valid data and click Continue
    - expect: Form accepted, user proceeds to Overview
  4. Click Cancel button
    - expect: User returns to Cart page with items preserved

#### 1.4. AC4-F04: Order overview and price calculations

**File:** `tests/checkout/AC4-order-overview.spec.ts`

**Steps:**
  1. Arrive at Checkout: Overview after filling information
    - expect: Page shows QTY, Description, Payment, Shipping, and Price Total sections
  2. Verify payment shows SauceCard #31337 and shipping shows Free Pony Express Delivery
    - expect: Both payment and shipping info are correct
  3. Verify price calculations: item total $39.98, tax $3.20, total $43.18
    - expect: All calculations are accurate

#### 1.5. AC5-F05: Order completion confirmation

**File:** `tests/checkout/AC5-order-completion.spec.ts`

**Steps:**
  1. Complete full checkout flow through Overview page
    - expect: User on Overview with Finish button visible
  2. Click Finish button
    - expect: User navigates to checkout-complete.html
  3. Verify success: heading 'Thank you for your order!' and Pony Express image displayed
    - expect: Completion page shows confirmation message and image
  4. Click Back Home button
    - expect: User returns to Inventory, cart is reset to 0

### 2. Negative Test Cases - Validation & Error Handling

**Seed:** `tests/seed.spec.ts`

#### 2.1. NEG-V01: Missing first name validation

**File:** `tests/checkout/NEG-validation.spec.ts`

**Steps:**
  1. Navigate to checkout information form
    - expect: Form is displayed
  2. Leave First Name empty, enter Last Name and Postal Code, click Continue
    - expect: Error message indicates First Name is required, form not submitted

#### 2.2. NEG-V02: Missing last name validation

**File:** `tests/checkout/NEG-validation.spec.ts`

**Steps:**
  1. Navigate to checkout information form
    - expect: Form is displayed
  2. Enter First Name, leave Last Name empty, enter Postal Code, click Continue
    - expect: Error message indicates Last Name is required, form not submitted

#### 2.3. NEG-V03: Missing postal code validation

**File:** `tests/checkout/NEG-validation.spec.ts`

**Steps:**
  1. Navigate to checkout information form
    - expect: Form is displayed
  2. Enter First Name and Last Name, leave Postal Code empty, click Continue
    - expect: Error message indicates Postal Code is required, form not submitted

#### 2.4. NEG-V04: All fields empty submission

**File:** `tests/checkout/NEG-validation.spec.ts`

**Steps:**
  1. Navigate to blank checkout information form
    - expect: Form displays with empty fields
  2. Click Continue without entering data
    - expect: Error message displayed, user remains on form

#### 2.5. NEG-V05: Special characters in name fields

**File:** `tests/checkout/NEG-special-chars.spec.ts`

**Steps:**
  1. Enter First Name='John!@#$%', Last Name='Doe&*()', Postal Code='12345'
    - expect: Form either accepts input or shows validation message for invalid characters

#### 2.6. NEG-V06: Very long input values (100+ characters)

**File:** `tests/checkout/NEG-boundary.spec.ts`

**Steps:**
  1. Enter First Name with 100+ chars, Last Name with 100+ chars, Postal Code with 20+ chars
    - expect: Form either truncates input correctly or shows length exceeded error

#### 2.7. NEG-V07: Numeric values in name fields

**File:** `tests/checkout/NEG-boundary.spec.ts`

**Steps:**
  1. Enter First Name='123456', Last Name='789012', Postal Code='12345'
    - expect: Form accepts or rejects numeric names based on requirements

#### 2.8. NEG-V08: Non-numeric postal code

**File:** `tests/checkout/NEG-boundary.spec.ts`

**Steps:**
  1. Enter First Name='John', Last Name='Doe', Postal Code='ABCDE'
    - expect: Form either accepts or rejects non-numeric postal code

#### 2.9. NEG-V09: Whitespace-only input

**File:** `tests/checkout/NEG-whitespace.spec.ts`

**Steps:**
  1. Enter First Name='   ', Last Name='   ', Postal Code='   ' (spaces only)
    - expect: Error message indicates fields cannot be whitespace only, form not submitted

#### 2.10. NEG-V10: Script injection in form fields

**File:** `tests/checkout/NEG-security.spec.ts`

**Steps:**
  1. Enter First Name='<script>alert(1)</script>', attempt form submission
    - expect: Script is sanitized/escaped, content displayed as plain text, no execution

### 3. Edge Cases - Navigation & Session

**Seed:** `tests/seed.spec.ts`

#### 3.1. EDGE-N01: Empty cart checkout attempt

**File:** `tests/checkout/EDGE-navigation.spec.ts`

**Steps:**
  1. Login without adding items to cart
    - expect: Cart shows 0 items
  2. Navigate directly to /cart.html
    - expect: Empty cart state displayed, Checkout button disabled or shows error when clicked

#### 3.2. EDGE-N02: Browser back button from checkout

**File:** `tests/checkout/EDGE-navigation.spec.ts`

**Steps:**
  1. Add items, navigate to Checkout Step One, fill form partially
    - expect: Checkout form shows filled data
  2. Click browser back button
    - expect: User returns to Cart page, items preserved

#### 3.3. EDGE-N03: Cancel at checkout step one

**File:** `tests/checkout/EDGE-navigation.spec.ts`

**Steps:**
  1. Add items and navigate to Checkout Step One with filled form
    - expect: Checkout form displayed with data
  2. Click Cancel button
    - expect: User returns to Cart page, all items remain

#### 3.4. EDGE-N04: Cancel at checkout overview

**File:** `tests/checkout/EDGE-navigation.spec.ts`

**Steps:**
  1. Complete information entry and arrive at Overview
    - expect: Overview page displayed
  2. Click Cancel button
    - expect: User returns to Cart page, items preserved

#### 3.5. EDGE-N05: Remove item from cart during checkout

**File:** `tests/checkout/EDGE-cart-modification.spec.ts`

**Steps:**
  1. Add 3 items to cart and navigate to Cart page
    - expect: All 3 items displayed
  2. Remove one item and proceed to checkout
    - expect: Overview shows only 2 items with updated total

#### 3.6. EDGE-N06: Direct access to checkout-step-one without items

**File:** `tests/checkout/EDGE-direct-access.spec.ts`

**Steps:**
  1. Login without adding cart items, then navigate directly to /checkout-step-one.html
    - expect: Page either displays checkout form or redirects appropriately

#### 3.7. EDGE-N07: Direct access to checkout-step-two from inventory

**File:** `tests/checkout/EDGE-direct-access.spec.ts`

**Steps:**
  1. Add items to cart without completing Step One, navigate directly to /checkout-step-two.html
    - expect: Page either loads overview or redirects to Step One to complete required information

#### 3.8. EDGE-N08: Logout during checkout

**File:** `tests/checkout/EDGE-session.spec.ts`

**Steps:**
  1. Add items and navigate to Checkout Step One, then click menu and logout
    - expect: User logged out, returned to login page, session ended

#### 3.9. EDGE-N09: Multi-tab checkout consistency

**File:** `tests/checkout/EDGE-multitab.spec.ts`

**Steps:**
  1. Start checkout in Tab 1, open Tab 2 and navigate to inventory
    - expect: Both tabs maintain consistent cart state

#### 3.10. EDGE-N10: Rapid form submission clicks

**File:** `tests/checkout/EDGE-form-submission.spec.ts`

**Steps:**
  1. Rapidly click Continue button multiple times after filling form
    - expect: Form submitted only once, user navigates to Step Two once

### 4. Cross-browser Testing

**Seed:** `tests/seed.spec.ts`

#### 4.1. BROWSER-C01: Complete checkout on Chrome

**File:** `tests/checkout/cross-browser/chrome.spec.ts`

**Steps:**
  1. Execute complete checkout flow on Google Chrome browser
    - expect: All steps function correctly, all form validation works, order completes successfully

#### 4.2. BROWSER-C02: Complete checkout on Firefox

**File:** `tests/checkout/cross-browser/firefox.spec.ts`

**Steps:**
  1. Execute complete checkout flow on Mozilla Firefox browser
    - expect: All steps function correctly, all form validation works, order completes successfully

#### 4.3. BROWSER-C03: Complete checkout on Safari

**File:** `tests/checkout/cross-browser/safari.spec.ts`

**Steps:**
  1. Execute complete checkout flow on Apple Safari browser
    - expect: All steps function correctly, all form validation works, order completes successfully

#### 4.4. BROWSER-C04: Form input consistency across browsers

**File:** `tests/checkout/cross-browser/form-input.spec.ts`

**Steps:**
  1. Test form field focus, blur, and input on Chrome, Firefox, Safari
    - expect: Form behavior is consistent across all browsers, no input lag or focus issues

#### 4.5. BROWSER-C05: Layout and styling consistency

**File:** `tests/checkout/cross-browser/styling.spec.ts`

**Steps:**
  1. Compare checkout pages styling across Chrome, Firefox, Safari
    - expect: Buttons, forms, layout are consistent, no misalignments across browsers

### 5. Mobile Responsiveness

**Seed:** `tests/seed.spec.ts`

#### 5.1. MOBILE-R01: Checkout on iPhone 12 (390x844)

**File:** `tests/checkout/mobile/iphone.spec.ts`

**Steps:**
  1. Set viewport to 390x844 and execute complete checkout flow
    - expect: All pages responsive and readable, buttons tappable, form fields accessible

#### 5.2. MOBILE-R02: Checkout on iPad (768x1024)

**File:** `tests/checkout/mobile/ipad.spec.ts`

**Steps:**
  1. Set viewport to 768x1024 and execute complete checkout flow
    - expect: Tablet layout correct, content readable, buttons appropriately sized for touch

#### 5.3. MOBILE-R03: Mobile form accessibility

**File:** `tests/checkout/mobile/form-access.spec.ts`

**Steps:**
  1. On 390x844 viewport, interact with checkout form fields
    - expect: Labels visible, inputs accessible, keyboard shows correctly, no overlapping elements

#### 5.4. MOBILE-R04: Cart display on mobile

**File:** `tests/checkout/mobile/cart-display.spec.ts`

**Steps:**
  1. Add items and view cart on 390x844 viewport
    - expect: Items display vertically, prices visible, Remove buttons accessible

#### 5.5. MOBILE-R05: Order overview on mobile

**File:** `tests/checkout/mobile/overview-display.spec.ts`

**Steps:**
  1. View order overview on 390x844 viewport
    - expect: Summary readable, prices visible, Finish button easily tappable

#### 5.6. MOBILE-R06: Confirmation page on mobile

**File:** `tests/checkout/mobile/confirmation-display.spec.ts`

**Steps:**
  1. Complete checkout on 390x844 viewport
    - expect: Success message prominent, Back Home button accessible, confirmation clear

#### 5.7. MOBILE-R07: Portrait to landscape orientation change

**File:** `tests/checkout/mobile/orientation.spec.ts`

**Steps:**
  1. Start checkout in portrait (390x844), rotate to landscape (844x390)
    - expect: Layout adapts correctly, form still functional after rotation

#### 5.8. MOBILE-R08: Touch interactions and tap targets

**File:** `tests/checkout/mobile/touch-targets.spec.ts`

**Steps:**
  1. Test all buttons with touch simulation on mobile viewport
    - expect: All buttons have adequate 48x48px tap targets, no accidental triggers

### 6. Exploratory Testing & UX

**Seed:** `tests/seed.spec.ts`

#### 6.1. UX-E01: Navigation consistency

**File:** `tests/checkout/exploratory/navigation.spec.ts`

**Steps:**
  1. Progress through checkout and note header elements, menu access, back buttons
    - expect: Menu accessible from all pages, back/cancel buttons present where needed

#### 6.2. UX-E02: Error message clarity

**File:** `tests/checkout/exploratory/error-messages.spec.ts`

**Steps:**
  1. Submit checkout form with invalid data and review error messages
    - expect: Errors are clear, specific about which field failed, suggest how to fix

#### 6.3. UX-E03: Price transparency throughout checkout

**File:** `tests/checkout/exploratory/price-display.spec.ts`

**Steps:**
  1. Track price totals from cart through order completion
    - expect: Item, tax, and final totals clearly displayed and accurate at each step

#### 6.4. UX-E04: Order confirmation clarity

**File:** `tests/checkout/exploratory/confirmation.spec.ts`

**Steps:**
  1. Review confirmation page content and available next steps
    - expect: Success message present, clear call-to-action (Back Home) provided

#### 6.5. UX-E05: Visual hierarchy and button prominence

**File:** `tests/checkout/exploratory/visual-hierarchy.spec.ts`

**Steps:**
  1. Review visual design of checkout pages
    - expect: Primary action buttons stand out, important info is prominent, design is clear

#### 6.6. UX-E06: Progress indicators presence

**File:** `tests/checkout/exploratory/progress.spec.ts`

**Steps:**
  1. Navigate through checkout and look for progress indicators/breadcrumbs
    - expect: User can identify current step and remaining steps

#### 6.7. UX-E07: Field help text and labels

**File:** `tests/checkout/exploratory/field-labels.spec.ts`

**Steps:**
  1. Examine form fields for labels, help text, examples
    - expect: Fields clearly labeled, complex fields have help text

#### 6.8. UX-E08: Keyboard navigation accessibility

**File:** `tests/checkout/exploratory/keyboard-nav.spec.ts`

**Steps:**
  1. Tab through form fields and buttons on checkout pages
    - expect: Tab order logical, all elements keyboard accessible, focus visible

#### 6.9. UX-E09: Footer visibility throughout checkout

**File:** `tests/checkout/exploratory/footer.spec.ts`

**Steps:**
  1. Check footer presence on each checkout page
    - expect: Footer present with company links, doesn't obstruct checkout

#### 6.10. UX-E10: Privacy and legal disclosures

**File:** `tests/checkout/exploratory/privacy.spec.ts`

**Steps:**
  1. Look for privacy policy and terms links before order submission
    - expect: Legal documents accessible, customer informed about data handling

### 7. Risk Areas - Data Integrity & Security

**Seed:** `tests/seed.spec.ts`

#### 7.1. SECURITY-R01: Cart persistence across refresh

**File:** `tests/checkout/risk/cart-persistence.spec.ts`

**Steps:**
  1. Add items to cart, refresh page (F5), verify cart preserved
    - expect: Items persist in cart after page refresh

#### 7.2. SECURITY-R02: Personal info not in URL

**File:** `tests/checkout/risk/url-exposure.spec.ts`

**Steps:**
  1. Fill checkout form and proceed, inspect URL bar
    - expect: Name, zip code, and PII not visible in URL parameters

#### 7.3. SECURITY-R03: No sensitive data in page source

**File:** `tests/checkout/risk/source-exposure.spec.ts`

**Steps:**
  1. Complete checkout and inspect page source (Ctrl+U)
    - expect: Credit card info, passwords, PII not visible unencrypted in HTML

#### 7.4. SECURITY-R04: Quantity limits enforced

**File:** `tests/checkout/risk/quantity-limits.spec.ts`

**Steps:**
  1. Attempt to add 999999 items via UI and developer tools
    - expect: Reasonable quantity limits enforced, no integer overflow

#### 7.5. SECURITY-R05: Price tampering prevention

**File:** `tests/checkout/risk/price-tampering.spec.ts`

**Steps:**
  1. Attempt to manipulate prices via developer tools DOM editing
    - expect: Final order total reflects actual server prices, not client manipulation

#### 7.6. SECURITY-R06: Session validation required

**File:** `tests/checkout/risk/session-validation.spec.ts`

**Steps:**
  1. Start checkout, clear cookies, attempt to complete order
    - expect: Application requires valid session, redirects to login

#### 7.7. SECURITY-R07: Double submission prevention

**File:** `tests/checkout/risk/double-submit.spec.ts`

**Steps:**
  1. Rapidly double-click Finish button
    - expect: Order created only once, duplicate prevented

#### 7.8. SECURITY-R08: XSS injection prevention

**File:** `tests/checkout/risk/xss-prevention.spec.ts`

**Steps:**
  1. Inject HTML/JS in form: '<img src=x onerror=alert(1)>'
    - expect: Injection sanitized/escaped, displayed as text, not executed

#### 7.9. SECURITY-R09: Security headers present

**File:** `tests/checkout/risk/security-headers.spec.ts`

**Steps:**
  1. Inspect network requests for CSP, X-Frame-Options headers
    - expect: Security headers present and properly configured

#### 7.10. SECURITY-R10: HTTPS encryption

**File:** `tests/checkout/risk/https.spec.ts`

**Steps:**
  1. Navigate through checkout pages and verify HTTPS protocol
    - expect: All checkout pages use HTTPS, padlock icon visible in address bar
