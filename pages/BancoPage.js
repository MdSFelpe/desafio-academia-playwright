export class BancoPage {
  constructor(page) {
    this.page = page;
    this.botaoAcessarBanco = page.getByRole('heading', { name: 'Banco QA' }).locator('..').getByRole('button', {name: 'Acessar'})
    this.campoValor = page.getByLabel('Valor do depósito');
    this.botaoDepositar = page.getByRole('button', { name: 'Adicionar saldo' });
    this.mensagemConfirmacao = page.getByText('Saldo adicionado com sucesso.')
  }

  async abrirBancoQA() {
    await this.botaoAcessarBanco.click();
  }

   async preencherValorDeposito(valor) {
    await this.campoValor.fill(String(valor));
  }

  async confirmarDeposito() {
    await this.botaoDepositar.click();
  }
}