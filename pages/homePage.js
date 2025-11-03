class homePage {
  constructor(page) {
    this.page = page;
    this.loggedInLabel = page.locator("text=Logged in as");
  }
  async isLoggedInAs(name) {
    try {
      await this.loggedInLabel.waitFor({ state: 'visible', timeout: 5000 });
      const txt = await this.loggedInLabel.first().innerText();
      return txt.includes(name);
    } catch (e) {
      return false;
    }
  }
}
module.exports = { homePage };