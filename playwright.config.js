/** @type {import('@playwright/test').PlaywrightTestConfig} */
const config = {
  testDir: './tests',  
  testMatch: /.*\.spec\.js/,  // padrão de nome de arquivo para o Playwright identificar como um teste.
  timeout: 30000,  // timeout de 30 segundos para os testes
  expect: { timeout: 5000 },  // timeout de 5 segundos para expects
  fullyParallel: true,  // habilitamos a execução dos testes em paralelo
  reporter: 'html',  // definimos o formato do relatório de resultados (no caso um site html)
  use: {
    browserName: 'chromium', // utilizaremos o chrome como browser único e padrão para os testes
    headless: false,  // marcamos 'false' para executar os testes em janelas visíveis
    screenshot: 'only-on-failure',  // definomos para serem tirados prints apenas se um teste falhar
    baseURL: 'https://www.saucedemo.com/',  // para usar a URL do saucedemo como base no page.goto('/')
  },
};

module.exports = config;