class registrationPage {
  constructor(page) {
    this.page = page;
    this.signupName = page.locator("input[data-qa='signup-name']");
    this.signupEmail = page.locator("input[data-qa='signup-email']");
    this.signupButton = page.locator("button[data-qa='signup-button']");
    this.genderMale = page.locator("label[for='id_gender1']");
    this.genderFemale = page.locator("label[for='id_gender2']");
    this.name = page.locator('#name');
    this.password = page.locator('#password');
    this.days = page.locator('#days');
    this.months = page.locator('#months');
    this.years = page.locator('#years');
    this.first_name = page.locator('#first_name');
    this.last_name = page.locator('#last_name');
    this.company = page.locator('#company');
    this.address1 = page.locator('#address1');
    this.address2 = page.locator('#address2');
    this.country = page.locator('#country');
    this.state = page.locator('#state');
    this.city = page.locator('#city');
    this.zipcode = page.locator('#zipcode');
    this.mobile_number = page.locator('#mobile_number');
    this.createAccountBtn = page.locator("button[data-qa='create-account']");
    this.createdAccountMsg = page.locator("h2[data-qa='account-created']");
    this.continueBtn = page.locator("a:has-text('Continue')");
    this.signUpError = page.locator("p:has-text('Email Address already exist!')");
  }
  async open() {
    await this.page.goto('/login');
    await this.signupName.waitFor({ state: 'visible' });
  }
  async signupBasic(name, email) {
    await this.signupName.fill(name);
    await this.signupEmail.fill(email);
    await this.signupButton.click();
  }
  async fillAccountDetails(data) {
    await this.password.waitFor({ state: 'visible' });
    if ((data.gender||'M').toLowerCase() === 'm') await this.genderMale.click();
    else await this.genderFemale.click();
    await this.name.fill(data.name);
    await this.password.fill(data.password);
    await this.days.selectOption(String(data.day));
    await this.months.selectOption({ label: data.month }).catch(()=>{});
    await this.years.selectOption(String(data.year));
    await this.first_name.fill(data.firstName);
    await this.last_name.fill(data.lastName);
    await this.company.fill(data.company);
    await this.address1.fill(data.address1);
    await this.address2.fill(data.address2);
    await this.country.selectOption({ label: data.country }).catch(()=>{});
    await this.state.fill(data.state);
    await this.city.fill(data.city);
    await this.zipcode.fill(String(data.zipcode));
    await this.mobile_number.fill(data.mobile);
  }
  async createAccount() {
    await this.createAccountBtn.click();
  }
}
module.exports = { registrationPage };