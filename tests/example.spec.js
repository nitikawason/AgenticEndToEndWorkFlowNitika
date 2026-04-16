const { test, expect } = require('@playwright/test');

test.describe('Example Test Suite', () => {
  test('should have title', async ({ page }) => {
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('should contain Get Started link', async ({ page }) => {
    await page.goto('https://playwright.dev');
    const getStartedLink = page.getByRole('link', { name: 'Get started' });
    await expect(getStartedLink).toBeVisible();
  });

  test('basic navigation', async ({ page }) => {
    // This is an example of a basic test
    await page.goto('https://example.com');
    const heading = page.getByRole('heading', { name: 'Example Domain' });
    await expect(heading).toBeVisible();
  });
});
