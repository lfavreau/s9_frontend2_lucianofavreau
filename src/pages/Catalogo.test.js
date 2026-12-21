import { fireEvent, render, screen } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import Catalogo from './Catalogo';
import catalogoReducer from '../features/catalogo/catalogoSlice';
import { obtenerLibros, obtenerGeneros } from '../services/api';
import { generos, listarLibros } from '../data/biblioteca';

jest.mock('../services/api', () => ({ obtenerLibros: jest.fn(), obtenerGeneros: jest.fn() }));

function montar() {
  const store = configureStore({ reducer: { catalogo: catalogoReducer } });
  return render(<Provider store={store}><MemoryRouter><Catalogo /></MemoryRouter></Provider>);
}

beforeEach(() => {
  jest.clearAllMocks();
  obtenerLibros.mockResolvedValue(listarLibros());
  obtenerGeneros.mockResolvedValue(generos);
});

test('muestra libros agrupados por género con sus datos REST', async () => {
  montar();
  expect(await screen.findByText('25 libros encontrados')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Narrativa' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Fantasía' })).toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: 'Ver detalle' })).toHaveLength(25);
});

test('filtra por género y permite limpiar el filtro', async () => {
  montar();
  await screen.findByText('25 libros encontrados');
  fireEvent.click(screen.getByRole('button', { name: 'Misterio' }));
  expect(screen.getByText('5 libros encontrados')).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Narrativa' })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Limpiar filtros' }));
  expect(screen.getByText('25 libros encontrados')).toBeInTheDocument();
});

test('busca por título y muestra un resultado vacío', async () => {
  montar();
  await screen.findByText('25 libros encontrados');
  fireEvent.change(screen.getByRole('searchbox', { name: 'Buscar libros' }), { target: { value: 'Dune' } });
  expect(screen.getByText('1 libro encontrado')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Dune' })).toBeInTheDocument();
  fireEvent.change(screen.getByRole('searchbox', { name: 'Buscar libros' }), { target: { value: 'inexistente' } });
  expect(screen.getByText('No se encontraron libros')).toBeInTheDocument();
});

test('permite recuperar los géneros tras un error REST', async () => {
  obtenerGeneros.mockRejectedValueOnce(new Error('Sin servicio')).mockResolvedValueOnce(generos);
  montar();
  expect(await screen.findByRole('alert')).toHaveTextContent('Error al consultar el catálogo');
  fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
  expect(await screen.findByText('25 libros encontrados')).toBeInTheDocument();
});
