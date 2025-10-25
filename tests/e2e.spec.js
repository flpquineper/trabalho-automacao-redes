// tests/saucedemo-e2e.spec.js

const { test, expect } = require('../support/index');

const productToTest = {
    name: 'Sauce Labs Backpack',
    description: 'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.',
    price: '$29.99'
};

const checkoutInfo = {
    firstName: 'Luis',
    lastName: 'Teste',
    postalCode: '12345'
};

test.describe('teste e2e', () => {

  test('Deve realizar o fluxo de compra completo', async ({ loginPage, productPage, cartPage, checkoutPage }) => {
    // Login
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await productPage.validateProductsPage(); // valida se o login levou para a página de produtos

    // navegação e validação do Produto
    await productPage.validateProductDetails(
        productToTest.name,
        productToTest.price,
        productToTest.description
    );

    // adicionar ao Carrinho
    await productPage.addProductToCart(productToTest.name);
    await productPage.goToCart();

    // validação no Carrinho e Checkout
    await cartPage.validateProductInCart(productToTest.name);
    await cartPage.goToCheckout();

    // preenchimento de dados e Finalização
    await checkoutPage.fillCheckoutInfo(
        checkoutInfo.firstName,
        checkoutInfo.lastName,
        checkoutInfo.postalCode
    );
    await checkoutPage.finishOrder();

    // Validação final
    await checkoutPage.validateOrderSuccess();
  });
});