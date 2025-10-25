const { test, expect } = require('../support/index');

test.describe('Realização do caminho verde e vermelho no fluxo de login', () => {

  test('Login Sucedido', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.validateSuccessfulLogin();
  });

  test('Login com username errado', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('luis_teste', 'secret_sauce');
    await loginPage.validateErrorMessage(loginPage.texts.errorInvalidCredentials);
  });

  test('Login com senha errada', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'Test@123');
    await loginPage.validateErrorMessage(loginPage.texts.errorInvalidCredentials);
  });

  test('Tentativa de login sem preencher os campos', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('', '');
    await loginPage.validateErrorMessage(loginPage.texts.errorRequiredFields);
  });

});