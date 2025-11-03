class basePage {
  constructor(page) {
    this.page = page;
  }
  async goto(path = '/') {
    await this.page.goto(path);
  }
}
module.exports = { basePage };