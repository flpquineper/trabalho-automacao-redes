const { test, expect } = require('../support/index');

test.describe('Funcionalidades do Checkout', () => {

  // antes de cada teste: login -> adiciona item -> vai pro carrinho -> vai pro checkout
  test.beforeEach(async ({ loginPage, productPage, cartPage }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await productPage.addProductToCart('Sauce Labs Onesie');
    await productPage.goToCart();
    await cartPage.goToCheckout();
  });

  test('Deve exibir mensagem de erro para checkout com nome em branco', async ({ checkoutPage }) => {
    // validação com campo não preenchido
    await checkoutPage.fillCheckoutInfo('', 'Doe', '12345');
    
    // validação da mensagem de erro esperada
    const errorMessage = checkoutPage.page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toHaveText('Error: First Name is required');
  });

  test('Deve ser possível cancelar o checkout e voltar para o carrinho', async ({ page }) => {
    await page.locator('[data-test="cancel"]').click();
    await expect(page).toHaveURL(/.*cart.html/);
  });

});