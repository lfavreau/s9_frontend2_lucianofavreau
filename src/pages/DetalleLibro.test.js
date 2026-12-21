import { render, screen } from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CONSULTAR_LIBRO } from '../graphql/queries';
import { obtenerLibro } from '../data/biblioteca';
import DetalleLibro from './DetalleLibro';

function montar(id, mock) {
  return render(
    <MockedProvider mocks={[mock]} addTypename={false}>
      <MemoryRouter initialEntries={[`/libros/${id}`]}>
        <Routes><Route path="/libros/:id" element={<DetalleLibro />} /></Routes>
      </MemoryRouter>
    </MockedProvider>
  );
}

function respuesta(id, libro) {
  return { request: { query: CONSULTAR_LIBRO, variables: { id } }, result: { data: { libro } } };
}

test('muestra detalles, ISBN, disponibilidad y usuarios con préstamos', async () => {
  montar('lib-01', respuesta('lib-01', obtenerLibro('lib-01')));
  expect(screen.getByRole('status')).toHaveTextContent('Consultando libro');
  expect(await screen.findByRole('heading', { name: 'La casa de los espíritus' })).toBeInTheDocument();
  expect(screen.getByText('5')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Valentina Rojas' })).toHaveAttribute('href', '/usuarios/usr-01');
  expect(screen.getByText('Préstamos activos')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Consultar edición del libro/i })).toHaveAttribute('href',obtenerLibro('lib-01').referencia);
});

test('muestra un libro sin préstamos', async () => {
  montar('lib-05', respuesta('lib-05', obtenerLibro('lib-05')));
  expect(await screen.findByText('Este libro no tiene préstamos activos.')).toBeInTheDocument();
});

test('muestra un libro no encontrado', async () => {
  montar('no-existe', respuesta('no-existe', null));
  expect(await screen.findByText('Libro no encontrado')).toBeInTheDocument();
});

test('presenta el error de GraphQL', async () => {
  montar('lib-01', {
    request: { query: CONSULTAR_LIBRO, variables: { id: 'lib-01' } },
    error: new Error('Falla GraphQL')
  });
  expect(await screen.findByRole('alert')).toHaveTextContent('No fue posible consultar el libro');
});
