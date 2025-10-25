const { test, expect } = require('../support/index');

test.describe('Funcionalidades da Página de Produtos', () => {

  // hook para fazer login antes de cada teste deste arquivo
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });
 
  test('Deve adicionar e remover um item do carrinho na página de produtos', async ({ productPage }) => {
    const productName = 'Sauce Labs Backpack';
    
    // adiciona um produto ao carrinho
    await productPage.addProductToCart(productName);
    
    // valida que o contador do carrinho agora mostra "1" referente ao produto adicionado
    await expect(productPage.elements.shoppingCartLink).toHaveText('1');

    // clica no botão "Remove"
    await productPage.elements.inventoryItem(productName).locator('button:has-text("Remove")').click();

    // valida que o contador do carrinho ficou vazio
    await expect(productPage.elements.shoppingCartLink).not.toContainText(/\d/);
  });

});