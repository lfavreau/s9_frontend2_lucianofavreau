import { fireEvent, render, screen } from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';
import { MemoryRouter } from 'react-router-dom';
import Usuarios from './Usuarios';
import { CONSULTAR_USUARIOS } from '../graphql/queries';
import { listarUsuarios } from '../data/biblioteca';

function montar(mock) {
  return render(<MockedProvider mocks={[mock]} addTypename={false}><MemoryRouter><Usuarios /></MemoryRouter></MockedProvider>);
}

test('consulta usuarios y libros prestados mediante GraphQL', async () => {
  montar({ request: { query: CONSULTAR_USUARIOS }, result: { data: { usuarios: listarUsuarios() } } });
  expect(screen.getByRole('status')).toHaveTextContent('Cargando usuarios');
  expect(await screen.findByText('9 usuarios encontrados')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Valentina Rojas' })).toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: 'Ver préstamos' })[0]).toHaveAttribute('href', '/usuarios/usr-01');
});

test('filtra usuarios por nombre y número de socio', async () => {
  montar({ request: { query: CONSULTAR_USUARIOS }, result: { data: { usuarios: listarUsuarios() } } });
  await screen.findByText('9 usuarios encontrados');
  fireEvent.change(screen.getByRole('searchbox', { name: 'Buscar usuario' }), { target: { value: 'SOC-1003' } });
  expect(screen.getByRole('heading', { name: 'Camila Muñoz' })).toBeInTheDocument();
  expect(screen.getByText('1 usuario encontrado')).toBeInTheDocument();
  fireEvent.change(screen.getByRole('searchbox', { name: 'Buscar usuario' }), { target: { value: 'NADIE' } });
  expect(screen.getByText('No se encontraron usuarios')).toBeInTheDocument();
});

test('informa problemas de comunicación con GraphQL', async () => {
  montar({ request: { query: CONSULTAR_USUARIOS }, error: new Error('Sin conexión') });
  expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar los usuarios');
});
