# 🎓 Escola Sapiros - QA Automation Portfolio

Projeto de automação de testes desenvolvido para demonstrar conhecimentos em **Qualidade de Software (QA)**, **Testes E2E**, **Testes de API** e **CI/CD**.

O projeto simula um sistema escolar completo com autenticação, gerenciamento de alunos e fluxos de matrícula, utilizando uma arquitetura Full Stack.

---

# 🚀 Tecnologias Utilizadas

## Backend

* NestJS
* TypeScript
* TypeORM
* MySQL
* JWT Authentication

## Frontend

* React
* Vite
* React Router

## Qualidade de Software

* Cypress
* Postman
* Newman

## DevOps

* GitHub Actions
* CI/CD Pipeline

---

# 🧪 Estratégia de Testes

## API Testing

Validação das principais rotas da aplicação utilizando:

* Postman
* Newman
* GitHub Actions

Fluxos testados:

* Login
* Autenticação JWT
* Rotas protegidas
* Validação de acesso não autorizado

---

## End-to-End Testing (E2E)

Automação de fluxos reais utilizando Cypress.

### Login

* Login válido
* Login inválido

### Dashboard

* Acesso ao painel da coordenação
* Navegação entre módulos

### Matrícula de Aluno

Fluxo completo de cadastro:

* Acesso à tela de matrícula
* Preenchimento dos dados do aluno
* Consulta de CEP
* Preenchimento automático de endereço
* Finalização do cadastro

---

# 🔄 Pipeline CI/CD

A aplicação possui pipeline automatizada utilizando GitHub Actions.

Etapas executadas:

* Build do Backend
* Execução de Migrations
* Criação automática de usuário de testes (Seed)
* Inicialização da API
* Build do Frontend
* Execução dos testes Cypress
* Validação automática do fluxo completo

## Evidência da Pipeline

> Adicione aqui o print do pipeline verde.

![Pipeline Cypress](docs/Pipeline-cypress.png)

---

# 📁 Estrutura do Projeto

```txt
.
├── Backend
│   ├── src
│   ├── database
│   ├── scripts
│   └── postman
│
├── Frontend
│   ├── src
│   ├── public
│   └── cypress
│       └── e2e
│
├── docs
│
└── .github
    └── workflows
```

---

# ▶️ Executando Localmente

## Backend

```bash
cd Backend
npm install
npm run start:dev
```

## Frontend

```bash
cd Frontend
npm install
npm run dev
```

---

# ▶️ Executando os Testes

## Cypress

```bash
npm run cy:open
```

ou

```bash
npm run cy:run
```

---

## Postman / Newman

```bash
newman run postman/"Escola Sapiros API.postman_collection.json"
```

---

# 🎯 Competências Demonstradas

* Testes End-to-End (E2E)
* Testes de API
* Automação com Cypress
* Postman e Newman
* GitHub Actions
* Integração Contínua (CI)
* CI/CD
* Banco de Dados MySQL
* Migrations
* Seed automatizado
* Versionamento Git
* Arquitetura Full Stack

---

# 👨‍💻 Autor

**Rodrigo Daniel**

QA | Automação de Testes | Cypress | Postman | GitHub Actions | Java | Engenharia de Software

LinkedIn: *(https://www.linkedin.com/in/rodrigo-daniel-lima/)*


