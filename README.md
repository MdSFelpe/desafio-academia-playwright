# Academia de Automação: Playwright + Cucumber

Testes automatizados da plataforma [Testa aí QA](https://projeto-front-automacao.vercel.app/).



### Cenários de teste

* **Cenário 1 (tela): depósito**
  * Entrar na plataforma pela tela de login com o utilizador do `.env`.
  * Abrir o **Banco QA** e depositar `100`.
  * Conferir a mensagem **Saldo adicionado com sucesso**.

* **Cenário 2 (API): depósito**
  * Fazer login pela API com o utilizador do `.env` e guardar o token.
  * Depositar `100` pela API.
  * Conferir o status `201` e a mensagem **Saldo adicionado com sucesso** na resposta.

## Instalações necessárias para funcionar

# 1- Visual Studio Code (VS Code)

1. Baixe o executável em [code.visualstudio.com](https://code.visualstudio.com/).
2. Execute o instalador, aceite os termos e avance.
3. Marque **Adicionar ao PATH** e **Abrir com Code** (arquivos e diretórios), depois clique em **Instalar** e **Concluir**.

### 1.2 Extensões do VS Code
1. Abra o VS Code e acesse a aba de extensões com **`Ctrl + Shift + X`** (ou **`Cmd + Shift + X`** no Mac).
2. Pesquise e instale as extensões abaixo:

| Extensão | Autor | Para que serve |
| :--- | :--- | :--- |
| **Playwright Test for VSCode** | Microsoft | Rodar e depurar testes pelo editor; achar seletores. |
| **Cucumber (Gherkin) Full Support** | Alexander Krechik | Cores no Gherkin e `Ctrl + clique` da frase para o código. |


# 2- Instalações de dependências
1. Instale as dependências do projeto:
   ```bash
   npm install
   ```

2. Instale o navegador Chromium do Playwright:
   ```bash
   npx playwright install chromium
   ```

## ❗⚠️ IMPORTANTE ⚠️❗

> Crie um arquivo `.env` usando o `.env.example` na raiz da pasta como base e preencha com os seus dados de cadastro no site do Testa aí QA (`USUARIO_EMAIL` e `USUARIO_SENHA`). Sem isso, os testes do `@desafio` não vão funcionar.
>
> Caso não utilize salvamento automático no VS Code, lembre-se de pressionar **`Ctrl + S`** (ou **`Cmd + S`** no Mac) para salvar o arquivo.


## Para rodar os testes

1. Após as configurações feitas e o `.env`criado e preenchido com sucesso e o terminal dentro do `Visual Studio Code` certifique-se de estar na pasta do projeto e coloque isso no terminal

```bash
npm test -- --grep  "@desafio" 
```

Para rodar os testes e ver o teste de tela acontecendo passo a passo coloque isso no terminal

```bash
npm test -- --grep  "@desafio" --debug 
```



