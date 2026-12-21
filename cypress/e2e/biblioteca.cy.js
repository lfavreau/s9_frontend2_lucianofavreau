describe('Lecturas para Todos - Evaluación Final', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('muestra la página inicial y permite navegar al catálogo', () => {
    cy.contains('h1', 'BIENVENIDO A TU BIBLIOTECA').should('be.visible');
    cy.contains('a', 'Explorar catálogo').click();
    cy.location('pathname').should('eq', '/catalogo');
    cy.contains('h1', 'NUESTRO CATÁLOGO').should('be.visible');
    cy.contains('25 libros encontrados').should('be.visible');
    cy.get('article img').first().scrollIntoView().should(($portada) => {
      expect($portada[0].naturalWidth).to.be.greaterThan(0);
    });
  });

  it('filtra los libros por género y restablece el catálogo', () => {
    cy.contains('a', 'Catálogo').click();
    cy.get('[role="group"][aria-label="Filtrar por género"]')
      .contains('button', 'Fantasía').click();
    cy.get('button[aria-pressed="true"]').should('contain.text', 'Fantasía');
    cy.get('section[aria-label="Libros de Fantasía"] article').should('have.length', 5);
    cy.contains('5 libros encontrados').should('be.visible');
    cy.contains('button', 'Limpiar filtros').click();
    cy.contains('25 libros encontrados').should('be.visible');
  });

  it('busca libros por título y por ISBN', () => {
    cy.contains('a', 'Catálogo').click();
    cy.get('#buscar-libros').type('La casa de los espíritus');
    cy.contains('1 libro encontrado').should('be.visible');
    cy.contains('h3', 'La casa de los espíritus').should('be.visible');
    cy.get('#buscar-libros').clear().type('9789563255140');
    cy.contains('1 libro encontrado').should('be.visible');
    cy.contains('h3', 'La casa de los espíritus').should('be.visible');
  });

  it('consulta detalles, ejemplares y préstamos de un libro mediante GraphQL', () => {
    cy.contains('a', 'Catálogo').click();
    cy.get('#buscar-libros').type('La casa de los espíritus');
    cy.contains('article', 'La casa de los espíritus')
      .contains('a', 'Ver detalle').click();
    cy.location('pathname').should('eq', '/libros/lib-01');
    cy.contains('h1', 'La casa de los espíritus').should('be.visible');
    cy.get('img[alt="Portada de La casa de los espíritus"]').should(($portada) => {
      expect($portada[0].naturalWidth).to.be.greaterThan(0);
    });
    cy.contains('9789563255140').should('be.visible');
    cy.get('[aria-label="Estado de los ejemplares"]').within(() => {
      cy.contains('Prestadas').should('be.visible');
      cy.contains('Disponibles').should('be.visible');
    });
    cy.contains('h2', 'Préstamos activos').should('be.visible');
    cy.contains('a', 'Valentina Rojas').should('be.visible');
  });

  it('muestra usuarios y los préstamos de un usuario mediante GraphQL', () => {
    cy.contains('a', 'Usuarios').click();
    cy.contains('h1', 'Usuarios y Préstamos').should('be.visible');
    cy.get('#buscar-usuarios').type('Valentina Rojas');
    cy.contains('1 usuario encontrado').should('be.visible');
    cy.contains('article', 'Valentina Rojas')
      .contains('a', 'Ver préstamos').click();
    cy.location('pathname').should('eq', '/usuarios/usr-01');
    cy.contains('h1', 'Valentina Rojas').should('be.visible');
    cy.contains('h2', 'Libros actualmente prestados').should('be.visible');
    cy.contains('La casa de los espíritus').should('be.visible');
  });

  it('muestra el estado vacío al buscar un libro inexistente', () => {
    cy.contains('a', 'Catálogo').click();
    cy.get('#buscar-libros').type('Libro inexistente 12345');
    cy.contains('No se encontraron libros').should('be.visible');
    cy.contains('button', 'Limpiar filtros').click();
    cy.contains('25 libros encontrados').should('be.visible');
  });
});
