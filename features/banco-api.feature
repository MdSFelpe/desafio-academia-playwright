# language: pt
@desafio
Funcionalidade: Desafio depósito - Através da API
    Como aluno da academia da Accenture
    Quero logar na minha conta via API usando o .env
    Acessar o módulo Banco QA via API
    Depositar um valor de R$ 100,00 na minha conta
    Ainda validar que o saldo foi adicionado com sucesso pela API conferindo o status code 201 e a mensagem "Saldo adicionado com sucesso."


    Cenário: Fazer um depósito na conta via API
        Dado que fiz login pela API
        Quando faço um depósito de 100 pela API
        Então a API responde com o status 201
        E a resposta traz a mensagem "Saldo adicionado com sucesso."

