import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Inicio from './Inicio';
import { obtenerLibros } from '../services/api';
import { listarLibros } from '../data/biblioteca';

jest.mock('../services/api', () => ({ obtenerLibros: jest.fn(), obtenerGeneros: jest.fn() }));

beforeEach(() => {
  jest.clearAllMocks();
});

test('muestra el resumen de títulos y préstamos desde REST', async () => {
  obtenerLibros.mockResolvedValue(listarLibros());
  render(<MemoryRouter><Inicio /></MemoryRouter>);
  expect(screen.getByRole('status')).toHaveTextContent('Consultando la colección');
  expect(await screen.findByText('25')).toBeInTheDocument();
  expect(screen.getByText('Títulos en catálogo')).toBeInTheDocument();
  expect(screen.getByText('Préstamos activos')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Explorar catálogo/ })).toHaveAttribute('href', '/catalogo');
});

test('muestra error y permite recuperar el catálogo', async () => {
  obtenerLibros.mockRejectedValueOnce(new Error('Falla')).mockResolvedValueOnce(listarLibros());
  render(<MemoryRouter><Inicio /></MemoryRouter>);
  expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo cargar el resumen');
  fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
  expect(await screen.findByText('Títulos en catálogo')).toBeInTheDocument();
});

test('presenta estado vacío si el backend no entrega libros', async () => {
  obtenerLibros.mockResolvedValue([]);
  render(<MemoryRouter><Inicio /></MemoryRouter>);
  expect(await screen.findByText('Aún no hay libros')).toBeInTheDocument();
});
