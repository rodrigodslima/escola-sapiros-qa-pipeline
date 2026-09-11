# Casos de Teste

## CT-001 - Login com sucesso

Pré-condição:
Usuário cadastrado no sistema.

Passos:

1. Informar e-mail válido.
2. Informar senha válida.
3. Clicar em Entrar.

Resultado Esperado:
Usuário deve acessar o dashboard.

---

## CT-002 - Login com senha inválida

Pré-condição:
Usuário cadastrado no sistema.

Passos:

1. Informar e-mail válido.
2. Informar senha inválida.
3. Clicar em Entrar.

Resultado Esperado:
Usuário não deve acessar o dashboard.

---

## CT-003 - Exibição do Dashboard

Pré-condição:
Usuário autenticado.

Passos:

1. Realizar login.

Resultado Esperado:
Dashboard deve exibir opções de gerenciamento e matrícula.

---

## CT-004 - Acesso à Matrícula

Pré-condição:
Usuário autenticado.

Passos:

1. Acessar menu Matrícula.

Resultado Esperado:
Tela de matrícula deve ser exibida.

---

## CT-005 - Cadastro de Aluno

Pré-condição:
Usuário autenticado.

Passos:

1. Informar dados pessoais.
2. Informar CPF.
3. Informar CEP válido.
4. Selecionar série.
5. Selecionar turno.
6. Salvar cadastro.

Resultado Esperado:
Aluno deve ser cadastrado com sucesso.

---

## CT-006 - Validação de CEP

Passos:

1. Informar CEP válido.

Resultado Esperado:
Endereço deve ser preenchido automaticamente.

---

## CT-007 - Pesquisa de Aluno

Pré-condição:
Aluno previamente cadastrado.

Passos:

1. Informar nome do aluno.
2. Executar pesquisa.

Resultado Esperado:
Aluno deve ser localizado.
