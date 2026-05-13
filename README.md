# Playwright QA Automation Framework

## Project Overview
This is a complete, production-ready Playwright automation framework built for testing the SauceDemo web application. It demonstrates an end-to-end (E2E) testing flow using the Page Object Model (POM) design pattern.

## Tech Stack
- **Framework:** Playwright
- **Language:** JavaScript
- **Design Pattern:** Page Object Model (POM)
- **CI/CD:** GitHub Actions

## Folder Structure
```
playwright-saucedemo-framework/
├── .github/
│   └── workflows/
│       └── tests.yml       # GitHub Actions CI configuration
├── pages/
│   ├── CartPage.js         # Page object for the Cart page
│   ├── LoginPage.js        # Page object for the Login page
│   └── ProductsPage.js     # Page object for the Products page
├── tests/
│   └── e2e.spec.js         # End-to-end test scenarios
├── utils/                  # Utility functions (empty for now, ready for expansion)
├── package.json            # Project dependencies and scripts
├── playwright.config.ts    # Playwright configuration file
└── README.md               # Project documentation
```

## Installation Steps
1. Ensure you have Node.js installed (v18 or higher recommended).
2. Clone this repository or extract the ZIP file.
3. Navigate to the project directory:
   ```bash
   cd playwright-saucedemo-framework
   ```
4. Install the project dependencies:
   ```bash
   npm install
   ```
5. Install the required Playwright browsers:
   ```bash
   npx playwright install
   ```

## How to Run Tests Locally
To run the tests in headless mode (default):
```bash
npx playwright test
```

## How to Run in Headed Mode
To run the tests in headed mode (UI visible):
```bash
npx playwright test --headed
```

## View Test Report
After running the tests, you can view the HTML report:
```bash
npx playwright show-report
```

## Why SauceDemo was Chosen
SauceDemo (https://www.saucedemo.com/) is a standard, reliable e-commerce practice site designed specifically for automation testing. It provides a consistent, predictable environment with clear elements and standard user flows (login, browse, cart, checkout), making it ideal for demonstrating a robust automation framework.

## Assumptions Made
- The user `standard_user` with password `secret_sauce` is valid and active.
- The first product listed on the inventory page is the "Sauce Labs Backpack".
- The application's DOM structure remains consistent with the current implementation.

## Expected Output
When running the tests, you should expect:
1. The browser to launch (if in headed mode).
2. Navigation to the SauceDemo login page.
3. Successful login using valid credentials.
4. The first product added to the cart.
5. Navigation to the cart page.
6. Verification that the product is present in the cart.
7. A successful test execution report with no failures.
