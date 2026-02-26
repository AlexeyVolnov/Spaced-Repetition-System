
describe('test page todo', () => {
  it('visit page', () => {
    cy.visit('http://localhost:3001/');
    cy.contains('Spaced Repetition System').should('be.visible');
    cy.contains('Создать задачу').should('be.visible');
  });
});
