# Playwright Testing Project

A modern testing framework project using Playwright with JavaScript.

## Features

- **Playwright Test Framework** - Cross-browser testing with Chromium, Firefox, and WebKit
- **JavaScript** - Simple JavaScript for writing tests
- **Flexible Configuration** - Easy configuration and customization
- **Multiple Reporters** - HTML reports, trace files, and more

## Project Structure

```
.
├── tests/                 # Test files
│   └── example.spec.js   # Example test cases
├── playwright.config.js   # Playwright configuration
├── package.json          # Project dependencies
└── README.md             # This file
```

## Installation

Install project dependencies:

```bash
npm install
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Debug tests
```bash
npm run test:debug
```

### Run tests with UI
```bash
npm run test:ui
```

### View test report
```bash
npm run test:report
```

## Configuration

Edit `playwright.config.js` to:
- Set base URL for your application
- Configure browsers (Chrome, Firefox, Safari)
- Set up mobile device testing
- Configure reporters
- Add web server startup commands

## Writing Tests

Create new test files in the `tests/` directory with the `.spec.js` extension:

```javascript
const { test, expect } = require('@playwright/test');

test('example test', async ({ page }) => {
  await page.goto('https://example.com');
  expect(page).toHaveTitle('Example');
});
```

For more information, visit the [Playwright Documentation](https://playwright.dev).

## License

MIT
