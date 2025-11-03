const { test, expect } = require('./testBase');
const { SignupPage, registrationPage } = require('../pages/registrationPage');
const data = require('../test-data/testData');

test.describe('Registration Tests', () => {
  test('Sign up successfully with new user', async ({ page }) => {
    const signup = new registrationPage(page);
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
  });

  test('Sign up with existing email shows an error', async ({ page }) => {
    const signup = new registrationPage(page);
    await signup.open();
    await signup.signupBasic(data.VALID_NAME, data.EXISTING_EMAIL);
    await expect(signup.signUpError).toBeVisible();
  });
});