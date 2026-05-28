describe('Aluno - matrícula, pesquisa e documentos pela tela', () => {
  const timestamp = Date.now();

  const aluno = 'Aluno Cypress Teste';
  const email = `aluno.cypress.${timestamp}@teste.com`;
  const emailResponsavel = `resp.${timestamp}@teste.com`;

  beforeEach(() => {
    cy.visit('/');

    cy.contains('CPF/E-mail/Matrícula')
      .parent()
      .find('input')
      .type('coordenacao@sapiros.com');

    cy.contains('Senha')
      .parent()
      .find('input')
      .type('12345678');

    cy.contains('button', 'Entrar').click();

    cy.url().should('include', '/dashboard/coordenacao');
  });

  it('deve cadastrar aluno pelo fluxo visual de matrícula', () => {
    cy.visit('/matricula');

    cy.contains('Dados pessoais do(a) aluno(a)').should('be.visible');

    cy.contains('Nome completo:').parent().find('input').type(aluno);
    cy.contains('Data de nascimento:').parent().find('input').type('2008-05-10');
    cy.contains('Sexo:').parent().find('select').select('Masculino');
    cy.contains('RG:').parent().find('input').type('1234567');
    cy.contains('Data de emissão:').parent().find('input').type('2018-01-01');
    cy.contains('Órgão emissor:').parent().find('input').type('SDS');
    cy.contains('CPF:').parent().find('input').type('52998224725');
    cy.contains('Celular:').parent().find('input').type('81999999999');
    cy.contains('E-mail:').parent().find('input').type(email);
    
    cy.contains('CEP:').parent().find('input').clear().type('50110-900');
    cy.wait(1500);

    cy.contains('Logradouro:').parent().find('input').should('not.have.value', '');
    cy.contains('Bairro:').parent().find('input').should('not.have.value', '');
    cy.contains('Número:').parent().find('input').clear().type('157');

    cy.contains('Nacionalidade:').parent().find('[class*="control"]').click();
    cy.contains('Brasil').click();

    cy.contains('Naturalidade:').parent().find('[class*="control"]').click();
    cy.contains('Recife').click();


    cy.contains('Série/Ano:').parent().find('select').select('1º ano');
    cy.contains('Turno:').parent().find('select').select('Manhã');
    cy.contains('Escola de Origem:').parent().find('input').type('Escola QA');

    cy.contains('Possui alergias?').parent().find('select').select('Não');
    cy.contains('Saída sozinho:').parent().find('select').select('Sim');
    cy.contains('Uso de imagem:').parent().find('select').select('Sim');

    cy.contains('button', 'Avançar').click();

    cy.contains('Dados pessoais do responsável').should('be.visible');

    cy.contains('Nome completo:').parent().find('input').type('Responsavel Cypress');
    cy.contains('Data de nascimento:').parent().find('input').type('1980-01-01');
    cy.contains('Sexo:').parent().find('select').select('Masculino');
    cy.contains('RG:').parent().find('input').type('7654321');
    cy.contains('Data de emissão:').parent().find('input').type('2010-01-01');
    cy.contains('Órgão emissor:').parent().find('input').type('SDS');
    cy.contains('CPF:').parent().find('input').type('15350946056');
    cy.contains('Celular:').parent().find('input').type('81988888888');
    cy.contains('E-mail:').parent().find('input').type(`resp.${Date.now()}@teste.com`);

    cy.contains('CEP:').parent().find('input').clear().type('50110-900');

    cy.wait(1500);

    cy.contains('Logradouro:').parent().find('input').should('not.have.value', '');

    cy.contains('Bairro:').parent().find('input').should('not.have.value', '');

    cy.contains('Número:').parent().find('input').clear().type('157');

    cy.contains('Nacionalidade').parent().find('[class*="control"]').click();

    cy.contains('Brasil').click();

    cy.contains('Naturalidade').parent().find('[class*="control"]')
      .click();

    cy.contains('Recife').click();


    cy.contains('button', 'Avançar').click();

    cy.contains('button', 'Avançar').click();
    cy.contains('button', 'Finalizar matrícula').click();

    //cy.contains('Matrícula criada com sucesso!', { timeout: 10000 })
      //.should('be.visible');
  });

  it('deve pesquisar aluno cadastrado no gerenciamento', () => {
    cy.visit('/gerenciamento');

    cy.contains('button', 'Aluno').click();

    cy.get('input[placeholder="Buscar por aluno"]').type(aluno);

    cy.contains(aluno, { timeout: 10000 }).should('be.visible');
    //cy.contains(email).should('be.visible');
  });

  it('deve abrir modal de edição de documentos do aluno', () => {
    cy.visit('/gerenciamento');

    cy.contains('button', 'Editar').click();

    cy.contains('Documentos do(a) aluno(a)', { timeout: 10000 }).should('be.visible');

    cy.contains('button', 'Confirmar alterações').scrollIntoView().should('be.visible');
  });
});