const { expect } = require('@playwright/test');

class CheckoutPage {
  constructor(page) {
    this.page = page;
  }
  
// objeto para localizar os elementos
  get elements() {
    return {
      firstNameInput: this.page.locator('[data-test="firstName"]'),
      lastNameInput: this.page.locator('[data-test="lastName"]'),
      postalCodeInput: this.page.locator('[data-test="postalCode"]'),
      continueButton: this.page.locator('[data-test="continue"]'),
      finishButton: this.page.locator('[data-test="finish"]'),
      successHeader: this.page.locator('.complete-header'),
    };
  }

  async fillCheckoutInfo(firstName, lastName, postalCode) {
    await this.elements.firstNameInput.fill(firstName);
    await this.elements.lastNameInput.fill(lastName);
    await this.elements.postalCodeInput.fill(postalCode);
    await this.elements.continueButton.click();
  }

  async finishOrder() {
    await this.elements.finishButton.click();
  }

  async validateOrderSuccess() {
    await expect(this.elements.successHeader).toHaveText('Thank you for your order!');
  }
}

module.exports = CheckoutPage;