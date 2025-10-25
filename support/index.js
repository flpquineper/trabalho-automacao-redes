const { test: base, expect } = require('@playwright/test');

const LoginPage  = require('../pages/LoginPage');
const ProductPage = require('../pages/ProductPage');
const CheckoutPage = require('../pages/CheckoutPage');
const CartPage = require('../pages/CartPage');

// Estamos utilizando o 'base.extend' pois ele facilita a criação das nossas Page Objects
// com ele podemos pedir as páginas diretamente nos testes
// sem precisar criar uma 'new LoginPage(page)' repetidamente em cada arquivo

const customTest = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
    
  },
});

module.exports = {test: customTest, expect};