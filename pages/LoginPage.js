const { expect } = require("@playwright/test");

exports.LoginPage = class LoginPage {
  /**
   * @param {import("@playwright/test").Page} page
   */
  constructor(page) {
    this.page = page;
    this.usernameField = page.locator("[data-test=\"username\"]");
    this.passwordField = page.locator("[data-test=\"password\"]");
    this.loginButton = page.locator("[data-test=\"login-button\"]");
    this.errorMessage = page.locator("[data-test=\"error\"]");
  }

  async login(username, password) {
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.loginButton.click();
  }

  async verifyLoginSuccess() {
    await expect(this.page).toHaveURL("https://www.saucedemo.com/inventory.html");
  }

  async invalidLoginCheck() {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toHaveText("Epic sadface: Username and password do not match any user in this service");
  }
};
