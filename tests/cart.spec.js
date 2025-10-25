const { test, expect } = require('../support/index');

const productName = 'Sauce Labs Bike Light';

test.describe('Funcionalidades do Carrinho de Compras', () => {

  // antes de cada teste faz login e adiciona um item ao carrinho
  test.beforeEach(async ({ loginPage, productPage }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await productPage.addProductToCart(productName);
    await productPage.goToCart();
  });

  test('Deve exibir o produto adicionado corretamente no carrinho', async ({ cartPage }) => {
    await cartPage.validateProductInCart(productName);
  });
  
  test('Deve remover um item do carrinho com sucesso', async ({ cartPage }) => {
    // valida que o item está lá
    await expect(cartPage.elements.cartItem(productName)).toBeVisible();

    // clica pra remover
    await cartPage.elements.cartItem(productName).locator('button:has-text("Remove")').click();

    // valida que o item não está mais visível
    await expect(cartPage.elements.cartItem(productName)).not.toBeVisible();
  });

  test('Botão "Continue Shopping" deve retornar para a página de produtos', async ({ page }) => {
    // clica no botão de voltar
    await page.locator('[data-test="continue-shopping"]').click();

    // valida se a URL é a da página de produtos
    await expect(page).toHaveURL(/.*inventory.html/);
  });

});