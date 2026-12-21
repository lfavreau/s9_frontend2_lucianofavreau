Lecturas para Todos

Aplicación web para consultar libros, disponibilidad de ejemplares, usuarios y préstamos de una biblioteca.

Tecnologías

React, JavaScript, React Router, Redux Toolkit, Tailwind CSS, REST, GraphQL, Apollo Client y MSW para simular el backend.

Funcionalidades

Catálogo de libros con título, autor e ISBN

Búsqueda por título e ISBN

Filtro por género, máximo 10 libros por género

Consulta de ejemplares disponibles y prestados

Detalle de usuarios y préstamos con fechas

Diseño responsivo

Los libros e ISBN son reales, con referencias de Buscalibre. Los usuarios, préstamos y cantidades de ejemplares son simulados.

Instalación

npm install
npm start

Pruebas

Pruebas unitarias con Jest y React Testing Library.

npm test -- --coverage --watchAll=false

Pruebas end-to-end con Cypress.

npx cypress run --browser chrome
