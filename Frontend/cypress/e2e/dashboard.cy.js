describe('Dashboard - Coordenação', () => {
  beforeEach(() => {
    cy.visit('/');

    cy.get('[name="identificador"]').type('coordenacao@sapiros.com');
    cy.get('[name="senha"]').type('12345678');
    cy.get('button[type="submit"]').click();

    cy.url().should('include', '/dashboard/coordenacao');
  });

  it('deve exibir o dashboard da coordenação', () => {
    cy.contains(/Matrícula|Gerenciamento|Home/i).should('be.visible');
  });

  it('deve acessar a área de matrícula', () => {
  cy.visit('/matricula');

  cy.url().should('include', '/matricula');

  cy.contains('Matrícula online').should('be.visible');
  cy.contains('Dados pessoais do(a) aluno(a)').should('be.visible');

  });
});