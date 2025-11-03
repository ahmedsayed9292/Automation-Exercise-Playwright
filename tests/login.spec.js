const { test, expect } = require('./testBase');
const { loginPage } = require('../pages/loginPage');
const { homePage } = require('../pages/homePage');
const data = require('../test-data/testData');

test.describe('Login Tests', () => {
  test('Sign in with valid email and password', async ({ page }) => {
    const signIn = new loginPage(page);
    const home = new homePage(page);
    await signIn.open();
    await signIn.login(data.EXISTING_EMAIL, data.VALID_PASSWORD);
    expect(await home.isLoggedInAs(data.VALID_NAME)).toBeTruthy();
  });

  test('Sign in with invalid email', async ({ page }) => {
    const signin = new loginPage(page);
    await signin.open();
    await signin.login(data.WRONG_EMAIL, data.VALID_PASSWORD);
    await expect(signin.loginError).toBeVisible();
  });

  test('Sign in with invalid password', async ({ page }) => {
    const signin = new loginPage(page);
    await signin.open();
    await signin.login(data.EXISTING_EMAIL, data.WRONG_PASSWORD);
    await expect(signin.loginError).toBeVisible();
  });

  test('Sign in with invalid email and password', async ({ page }) => {
    const signin = new loginPage(page);
    await signin.open();
    await signin.login(data.WRONG_EMAIL, data.WRONG_PASSWORD);
    await expect(signin.loginError).toBeVisible();
  });
});