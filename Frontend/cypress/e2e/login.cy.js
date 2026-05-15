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

  it('deve exibir erro com senha inválida', () => {
    cy.get('[name="identificador"]').type('coordenacao@sapiros.com');
    cy.get('[name="senha"]').type('senhaerrada');
    cy.get('button[type="submit"]').click();

    cy.contains(/inválida|incorreta|erro|não encontrado/i).should('be.visible');
  });

  it('deve validar campos obrigatórios', () => {
    cy.get('button[type="submit"]').click();

    cy.get('[name="identificador"]').should('be.visible');
    cy.get('[name="senha"]').should('be.visible');
  });
});