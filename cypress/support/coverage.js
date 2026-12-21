afterEach(() => {
  cy.window().then(win => {
    expect(win.__coverage__, 'instrumentación Istanbul').to.exist;
    cy.task('collectCoverage', win.__coverage__, { log: false });
  });
});
