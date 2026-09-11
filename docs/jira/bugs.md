# Registro de Defeitos

## BUG-001 - Mensagem de erro não exibida para login inválido

### Severidade

Média

### Prioridade

Alta

### Ambiente

Web

### Pré-condição

Usuário na tela de login.

### Passos para reproduzir

1. Informar e-mail válido.
2. Informar senha inválida.
3. Clicar em Entrar.

### Resultado Esperado

O sistema deve exibir mensagem informando credenciais inválidas.

### Resultado Atual

Usuário permanece na tela sem feedback visual.

### Status

Aberto

---

## BUG-002 - Cadastro permite salvar aluno sem telefone

### Severidade

Baixa

### Prioridade

Média

### Ambiente

Web

### Pré-condição

Usuário autenticado.

### Passos para reproduzir

1. Acessar tela de matrícula.
2. Preencher demais campos obrigatórios.
3. Deixar telefone vazio.
4. Salvar cadastro.

### Resultado Esperado

Sistema deve validar o preenchimento do telefone.

### Resultado Atual

Cadastro é realizado sem validação.

### Status

Aberto

---

## BUG-003 - CEP inválido não apresenta mensagem ao usuário

### Severidade

Média

### Prioridade

Média

### Ambiente

Web

### Passos para reproduzir

1. Acessar matrícula.
2. Informar CEP inexistente.

### Resultado Esperado

Sistema deve informar CEP inválido.

### Resultado Atual

Campo permanece sem retorno ao usuário.

### Status

Aberto
