describe('CRUD de Aluno pela Tela - E2E', () => {
  const aluno = {
    nome: 'Aluno Cypress UI',
    cpf: '98134024239',
    email: 'aluno.cypress.ui@sapiros.com',
    sexo : "MASCULINO",
    Celular: '81999999999',
    dataNascimento: '2005-05-10',
    //senha: '12345678',
    
  };

  beforeEach(() => {
    cy.visit('/');

    cy.get('[name="identificador"]').type('coordenacao@sapiros.com');
    cy.get('[name="senha"]').type('12345678');
    cy.get('button[type="submit"]').click();

    cy.url().should('include', '/dashboard/coordenacao');
  });

  it('deve cadastrar aluno pela interface', () => {
    cy.contains('button', /Matrícula/i).click();

    cy.contains(/Matrícula online|Cadastro|Aluno/i).should('be.visible');

    cy.get('[name="nome"]').type(aluno.nome);
    cy.get('[name="cpf"]').type(aluno.cpf);
    cy.get('[name="email"]').type(aluno.email);
    cy.get('[name="celular"]').type(aluno.Celular);
    cy.get('[name="data_nascimento"]').type(aluno.dataNascimento);
    cy.get('[name="sexo"]').select("MASCULINO");
    //cy.get('[name="senha"]').type(aluno.senha);

    cy.get('[name="sexo"]').select('MASCULINO');

    cy.get('[name="logradouro"]').type('Rua QA');
    cy.get('[name="enderecoNumero"]').type('100');
    cy.get('[name="enderecoCep"]').type('50000000');
    cy.get('[name="enderecoBairro"]').type('Centro');
    cy.get('[name="enderecoCidade"]').type('Recife');
    cy.get('[name="enderecoEstado"]').select('PE');

    cy.get('[name="serieAno"]').select('1º ANO');
    cy.get('[name="escolaOrigem"]').type('Escola QA');

    cy.get('[name="rgNumero"]').type('1234567');
    cy.get('[name="rgDataEmissao"]').type('2018-01-01');
    cy.get('[name="rgOrgaoEmissor"]').type('SDS');

    cy.get('[name="nacionalidade"]').type('Brasileiro');
    cy.get('[name="naturalidade"]').type('Recife');

    cy.get('[name="responsavelNome"]').type('Responsável QA');
    cy.get('[name="responsavelCpf"]').type('12345678901');
    cy.get('[name="responsavelTelefone"]').type('81988888888');
    cy.get('[name="responsavelEmail"]').type('resp.qa@sapiros.com');

    cy.contains('button', /Salvar|Cadastrar|Enviar/i).click();

    cy.contains(/sucesso|cadastrado|matrícula realizada/i).should('be.visible');
  });
});