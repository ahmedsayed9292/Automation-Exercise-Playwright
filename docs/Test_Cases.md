# 🧪 Test Cases – Authentication Module (Signup / Login / Logout)

## 📋 Registration Test Cases

| **ID** | **Test Case** | **Description** | **Expected Result** |
|:-------|:---------------|:----------------|:--------------------|
| TC1 | Sign up successfully with new user | Register a new user with all valid data | Account should be created successfully and user redirected to the home page |
| TC2 | Sign up with existing email shows an error | Try to register using an email that already exists | System should display “Email Address already exist” message |

---

## 🔐 Login Test Cases

| **ID** | **Test Case** | **Description** | **Expected Result** |
|:-------|:---------------|:----------------|:--------------------|
| TC3 | Sign in with valid email and password | Login using valid registered credentials | User should be logged in and “Logged in as [username]” should appear |
| TC4 | Sign in with invalid email | Use an email that doesn’t exist in the system | System should display the same error message |
| TC5 | Sign in with invalid password | Enter a valid email with an incorrect password | System should display “Your email or password is incorrect!” |
| TC6 | Sign in with invalid email and password | Both credentials invalid | Error message should be displayed |

---

## 🚪 Logout Test Case

| **ID** | **Test Case** | **Description** | **Expected Result** |
|:-------|:---------------|:----------------|:--------------------|
| TC7 | Sign out successfully | Logout from the navigation bar | User should be redirected to the login/signup page and session should be cleared |

---

## 🔁 End-to-End Flow

| **ID** | **Test Case** | **Description** | **Expected Result** |
|:-------|:---------------|:----------------|:--------------------|
| TC8 | End-to-End Flow | Signup → Logout → Login again with the same credentials | Flow should complete successfully without errors |

---

## 🌐 Cross-Browser and Responsive Testing

| **Area** | **Description** | **Expected Result** |
|:----------|:----------------|:--------------------|
| Cross-browser Testing | Execute all test cases on Chromium, Firefox, and WebKit browsers | All tests pass consistently |
| Mobile View | Run tests using a mobile viewport (e.g., iPhone 13) to verify responsiveness | Layout and flow work without UI breaks |

---

## ⚙️ CI/CD Integration Proposal

The Playwright test suite can be integrated into a CI/CD pipeline (e.g., **GitHub Actions** or **Jenkins**) to automatically execute tests on every commit.

### Example Steps:
- Add Playwright to CI pipeline  
- Run the command:
  ```bash
  npx playwright test --reporter=html
  ```
- Upload the HTML report artifact automatically (found in the `playwright-report/` directory)

---
