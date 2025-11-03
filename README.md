# Automation Exercise with Playwright

Playwright end-to-end tests for https://automationexercise.com

## Quick start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Install Playwright browsers:
   ```bash
   npm run install:browsers
   ```
3. Run tests (generate HTML report):
   ```bash
   npm test
   ```
4. Show report:
   ```bash
   npm run show-report
   ```

## Structure

- `pages/` : Page objects (basePage, signupPage, signinPage, signoutPage, homePage)
- `tests/` : Test files (use `tests/testBase.js` to import `test` and `expect`)
- `test-data/` : test data constants
- `playwright-report/` : generated HTML report after running tests