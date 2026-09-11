Funcionalidade: Login

Cenário: Login com sucesso
Dado que o coordenador está na tela de login
Quando informar e-mail válido
E informar senha válida
E clicar em Entrar
Então deverá acessar o dashboard

Cenário: Login com senha inválida
Dado que o coordenador está na tela de login
Quando informar e-mail válido
E informar senha inválida
E clicar em Entrar
Então não deverá acessar o dashboard


