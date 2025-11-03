class loginPage {
  constructor(page) {
    this.page = page;
    this.loginEmail = page.locator("input[data-qa='login-email']");
    this.loginPassword = page.locator("input[data-qa='login-password']");
    this.loginBtn = page.locator("button[data-qa='login-button']");
    this.loginError = page.locator("p:has-text('Your email or password is incorrect!')");
    this.loggedInAs = page.locator("text=Logged in as");
  }
  async open() {
    await this.page.goto('/login');
    await this.loginEmail.waitFor({ state: 'visible' });
  }
  async login(email, password) {
    await this.loginEmail.fill(email);
    await this.loginPassword.fill(password);
    await this.loginBtn.click();
  }
}
module.exports = { loginPage };