const { test, expect } = require('./testBase');
const { registrationPage } = require('../pages/registrationPage');
const { loginPage } = require('../pages/loginPage');
const data = require('../test-data/testData');

test('E2E - signup -> logout -> login', async ({ page }) => {
  const signup = new registrationPage(page);
  const signin = new loginPage(page);

  await signup.open();
  const uniqueEmail = `user${Date.now()}${data.UNIQUE_EMAIL_SUFFIX}`;
  await signup.signupBasic(data.VALID_NAME, uniqueEmail);
  await signup.fillAccountDetails({
    gender: data.Gender,
    name: data.VALID_NAME,
    password: data.VALID_PASSWORD,
    day: data.BIRTH_DAY,
    month: data.BIRTH_MONTH,
    year: data.BIRTH_YEAR,
    firstName: data.FIRST_NAME,
    lastName: data.LAST_NAME,
    company: data.COMPANY,
    address1: data.ADDRESS1 || data.ADDRESS1,
    address2: data.ADDRESS2 || data.ADDRESS2,
    country: data.COUNTRY,
    state: data.STATE,
    city: data.CITY,
    zipcode: data.ZIP_CODE,
    mobile: data.MOBILE
  });
  await signup.createAccount();
  await expect(signup.createdAccountMsg).toBeVisible();
  await signup.continueBtn.click();
  await expect(page.locator('text=Logout')).toBeVisible();

  // logout
  const signout = new (require('../pages/logoutPage').logoutPage)(page);
  await signout.logout();
  await expect(page).toHaveURL(/login/);

  // login with existing
  await signin.open();
  await signin.login(data.EXISTING_EMAIL, data.VALID_PASSWORD);
  const home = new (require('../pages/homePage').homePage)(page);
  expect(await home.isLoggedInAs(data.VALID_NAME)).toBeTruthy();
});