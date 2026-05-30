# 🎓 Escola Sapiros QA Portfolio

Projeto desenvolvido com foco em práticas de Qualidade de Software (QA), automação de testes, integração contínua e validação de fluxos reais de negócio.

---

## 📌 Objetivo

Demonstrar conhecimentos em:

* Testes End-to-End (E2E)
* Automação de testes com Cypress
* Testes de API
* Integração Contínua (CI)
* GitHub Actions
* Backend NestJS
* Frontend React
* Banco de dados MySQL
* Fluxos reais de sistema escolar

---

## 🚀 Tecnologias Utilizadas

### Backend

* NestJS
* TypeScript
* TypeORM
* MySQL
* JWT Authentication

### Frontend

* React
* Vite
* React Router

### Testes

* Cypress
* Newman / Postman

### DevOps

* GitHub Actions
* Pipeline CI/CD

---

## 📂 Estrutura do Projeto

```txt
Backend/
 ├── src/
 ├── database/
 ├── scripts/
 └── postman/

Frontend/
 ├── src/
 ├── cypress/
 │    └── e2e/
 └── public/
```

---

## ✅ Funcionalidades Testadas

### Login

* Login válido
* Login inválido
* Validação de autenticação

### Dashboard

* Acesso ao dashboard da coordenação
* Navegação para área de matrícula

### Matrícula de Aluno

Fluxo completo de cadastro:

* Acesso à matrícula
* Preenchimento dos dados do aluno
* Validação de campos obrigatórios
* Preenchimento automático de endereço via CEP
* Finalização da matrícula

---

## 🔄 Pipeline CI/CD

O projeto possui pipeline automatizada utilizando GitHub Actions.

Etapas executadas:

1. Inicialização do MySQL
2. Build do Backend
3. Execução das Migrations
4. Criação automática do usuário de teste
5. Inicialização da API
6. Build do Frontend
7. Execução dos testes Cypress
8. Validação do fluxo completo

---

## 👨‍💻 Usuário de Teste

```txt
Email:
coordenacao@sapiros.com

Senha:
12345678
```

---

## ▶️ Executando Localmente

### Backend

```bash
cd Backend
npm install
npm run start:dev
```

### Frontend

```bash
cd Frontend
npm install
npm run dev
```

---

## 🧪 Executando os Testes

Abrir Cypress:

```bash
npm run cy:open
```

Executar em modo headless:

```bash
npm run cy:run
```

---

## 🎯 Destaques do Projeto

* Automação E2E com Cypress
* Fluxo real de negócio
* Integração Frontend + Backend
* Banco MySQL em pipeline
* Seed automatizado para ambiente de testes
* Execução automática no GitHub Actions
* Projeto voltado para portfólio QA

---

## 📚 Aprendizados Aplicados

* Automação de testes
* Estratégias E2E
* Integração Contínua
* CI/CD
* Testes de API
* Git Flow
* Qualidade de Software

---

## 📎 Autor

Rodrigo Daniel

QA | Testes de Software | Automação | Cypress | Postman | GitHub Actions | Java
