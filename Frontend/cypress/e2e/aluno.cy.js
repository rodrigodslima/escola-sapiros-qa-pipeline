describe('Aluno - Coordenação', () => {
  beforeEach(() => {
    cy.visit('/');

    cy.get('[name="identificador"]').type('coordenacao@sapiros.com');
    cy.get('[name="senha"]').type('12345678');
    cy.get('button[type="submit"]').click();

    cy.url().should('include', '/dashboard/coordenacao');
  });

  it('deve abrir a tela de matrícula de aluno', () => {
    cy.contains('button', /Matrícula/i).click();

    cy.contains(/Matrícula online/i).should('be.visible');
  });
});