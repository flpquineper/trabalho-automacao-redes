const { expect } = require('@playwright/test');

class ProductPage {
  constructor(page) {
    this.page = page;
  }

  // objeto para localizar os elementos 
  get elements() {
    return {
      pageTitle: this.page.locator('.title'),
      inventoryItem: (productName) => this.page.locator('.inventory_item').filter({ hasText: productName }),
      addToCartButton: (productName) => this.elements.inventoryItem(productName).locator('button:has-text("Add to cart")'),
      productPrice: (productName) => this.elements.inventoryItem(productName).locator('.inventory_item_price'),
      productDescription: (productName) => this.elements.inventoryItem(productName).locator('.inventory_item_desc'),
      shoppingCartLink: this.page.locator('.shopping_cart_link'),
    };
  }

  async validateProductsPage() {
    await expect(this.elements.pageTitle).toHaveText('Products');
  }

  async validateProductDetails(productName, expectedPrice, expectedDescription) {
    await expect(this.elements.inventoryItem(productName)).toBeVisible();
    await expect(this.elements.productPrice(productName)).toHaveText(expectedPrice);
    await expect(this.elements.productDescription(productName)).toHaveText(expectedDescription);
  }

  async addProductToCart(productName) {
    await this.elements.addToCartButton(productName).click();
  }

  async goToCart() {
    await this.elements.shoppingCartLink.click();
  }
}

module.exports = ProductPage;