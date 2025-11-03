class logoutPage {
  constructor(page) {
    this.page = page;
    this.logoutBtn = page.locator("text=Logout");
  }
  async logout() {
    await this.logoutBtn.click();
  }
}
module.exports = { logoutPage };