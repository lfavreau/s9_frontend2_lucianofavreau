import reducer, { cambiarGenero, cambiarBusqueda, reiniciarFiltros, seleccionarFiltros } from './catalogoSlice';

test('inicializa los filtros', () => {
  expect(reducer(undefined, { type: 'inicio' })).toEqual({ genero: 'Todos', busqueda: '' });
});

test('cambia el género y el texto de búsqueda', () => {
  const conGenero = reducer(undefined, cambiarGenero('Misterio'));
  const conBusqueda = reducer(conGenero, cambiarBusqueda('Sherlock'));
  expect(conBusqueda).toEqual({ genero: 'Misterio', busqueda: 'Sherlock' });
  expect(seleccionarFiltros({ catalogo: conBusqueda })).toEqual(conBusqueda);
});

test('reinicia los filtros del catálogo', () => {
  const estado = { genero: 'Historia', busqueda: 'Chile' };
  expect(reducer(estado, reiniciarFiltros())).toEqual({ genero: 'Todos', busqueda: '' });
});
