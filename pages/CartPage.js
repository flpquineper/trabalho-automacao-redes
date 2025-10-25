const { expect } = require('@playwright/test');

class CartPage {
  constructor(page) {
    this.page = page;
  }
// objeto para localizar os elementos
  get elements() {
    return {
      cartItem: (productName) => this.page.locator('.cart_item').filter({ hasText: productName }),
      checkoutButton: this.page.locator('[data-test="checkout"]'),
    };
  }

  async validateProductInCart(productName) {
    await expect(this.elements.cartItem(productName)).toBeVisible();
  }

  async goToCheckout() {
    await this.elements.checkoutButton.click();
  }
}

module.exports = CartPage;