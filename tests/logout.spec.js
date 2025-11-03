const { test, expect } = require('./testBase');
const { loginPage } = require('../pages/loginPage');
const { logoutPage } = require('../pages/logoutPage');
const data = require('../test-data/testData');

test('Sign out successfully', async ({ page }) => {
  const signin = new loginPage(page);
  const signout = new logoutPage(page);
  await signin.open();
  await signin.login(data.EXISTING_EMAIL, data.VALID_PASSWORD);
  await expect(page.locator('text=Logged in as')).toBeVisible();
  await signout.logout();
  await expect(page).toHaveURL(/login/);
});