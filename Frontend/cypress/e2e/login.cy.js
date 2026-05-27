describe('Login - Coordenação', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('deve realizar login com sucesso', () => {
    cy.get('[name="identificador"]').type('coordenacao@sapiros.com');
    cy.get('[name="senha"]').type('12345678');
    cy.get('button[type="submit"]').click();

    cy.url().should('include', '/dashboard/coordenacao');
  });

  it('deve impedir login com senha inválida', () => {
    cy.get('[name="identificador"]').type('coordenacao@sapiros.com');
    cy.get('[name="senha"]').type('senhaerrada');
    cy.get('button[type="submit"]').click();

    cy.url().should('not.include', '/dashboard/coordenacao');
  });
});