import { render, screen } from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CONSULTAR_USUARIO } from '../graphql/queries';
import { obtenerUsuario } from '../data/biblioteca';
import DetalleUsuario from './DetalleUsuario';

function montar(id, mock) {
  return render(
    <MockedProvider mocks={[mock]} addTypename={false}>
      <MemoryRouter initialEntries={[`/usuarios/${id}`]}>
        <Routes><Route path="/usuarios/:id" element={<DetalleUsuario />} /></Routes>
      </MemoryRouter>
    </MockedProvider>
  );
}

test('muestra libros, ISBN y fechas de préstamo de un usuario', async () => {
  montar('usr-01', {
    request: { query: CONSULTAR_USUARIO, variables: { id: 'usr-01' } },
    result: { data: { usuario: obtenerUsuario('usr-01') } }
  });
  expect(await screen.findByRole('heading', { name: 'Valentina Rojas' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'La casa de los espíritus' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Dune' })).toBeInTheDocument();
  expect(screen.getAllByText('Devolución')).toHaveLength(2);
});

test('muestra un usuario no encontrado', async () => {
  montar('no-existe', {
    request: { query: CONSULTAR_USUARIO, variables: { id: 'no-existe' } },
    result: { data: { usuario: null } }
  });
  expect(await screen.findByText('Usuario no encontrado')).toBeInTheDocument();
});

test('informa errores de GraphQL', async () => {
  montar('usr-01', {
    request: { query: CONSULTAR_USUARIO, variables: { id: 'usr-01' } },
    error: new Error('Sin servicio')
  });
  expect(await screen.findByRole('alert')).toHaveTextContent('No fue posible consultar el usuario');
});
