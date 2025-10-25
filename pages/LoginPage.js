const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
  }

  // objeto para localizar elementos
  get elements() {
    return {
      usernameInput: this.page.locator('[data-test="username"]'),
      passwordInput: this.page.locator('[data-test="password"]'),
      loginButton: this.page.locator('[data-test="login-button"]'),
      errorMessage: this.page.locator('[data-test="error"]'),
    };
  }

  // objeto para os textos esperados
  get texts() {
    return {
      errorInvalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
      errorLockedUser: 'Epic sadface: Sorry, this user has been locked out.',
      errorRequiredFields: 'Epic sadface: Username is required',
    };
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(username, password) {
    await this.elements.usernameInput.fill(username);
    await this.elements.passwordInput.fill(password);
    await this.elements.loginButton.click();
  }

  async validateSuccessfulLogin() {
    await expect(this.page).toHaveURL('/inventory.html');
  }

  async validateErrorMessage(expectedMessage) {
    await expect(this.elements.errorMessage).toHaveText(expectedMessage);
  }
}

module.exports = LoginPage;