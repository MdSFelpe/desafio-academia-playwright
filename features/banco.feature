# language: pt
@desafio
Funcionalidade: Desafio depósito
    Como aluno da academia da Accenture
    Quero fazer um depósito na conta
    Para validar o depósito da conta

    Contexto:
    Dado que acesso a plataforma
    E faço login com o meu usuário do arquivo .env
    E vejo a página inicial da plataforma
    
    Cenário: Fazer um depósito na conta
        Quando acesso o módulo Banco QA
        E preencho o valor do depósito com "100"
        E clico no botão "Adicionar saldo"
        Então vejo a mensagem "Saldo adicionado com sucesso."