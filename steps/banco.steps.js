import { BancoPage } from '../pages/BancoPage.js';
import { When} from '../support/bdd.js';

When('acesso o módulo Banco QA', async ({page}) => {
  const bancoPage = new BancoPage(page);
  await bancoPage.abrirBancoQA();
});

When('preencho o valor do depósito com {string}', async ({page}, arg) => {
  const bancoPage = new BancoPage(page);
  await bancoPage.preencherValorDeposito(arg);
});

When('clico no botão {string}', async ({page}, arg) => {
  const bancoPage = new BancoPage(page);
  await bancoPage.confirmarDeposito();
});