import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import TarjetaLibro from './TarjetaLibro';
import { obtenerLibro } from '../data/biblioteca';

test('muestra un libro, el ISBN, las copias y los lectores con préstamos', () => {
  const libro = obtenerLibro('lib-01');
  render(<MemoryRouter><TarjetaLibro libro={libro} /></MemoryRouter>);
  expect(screen.getByRole('heading', { name: libro.titulo })).toBeInTheDocument();
  expect(screen.getByText(`ISBN ${libro.isbn}`)).toBeInTheDocument();
  expect(screen.getByText('2 prestadas')).toBeInTheDocument();
  expect(screen.getByText('5 disponibles')).toBeInTheDocument();
  expect(screen.getByText(/Valentina Rojas/)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Ver detalle' })).toHaveAttribute('href', '/libros/lib-01');
});

test('informa cuando un libro no tiene préstamos', () => {
  render(<MemoryRouter><TarjetaLibro libro={obtenerLibro('lib-05')} /></MemoryRouter>);
  expect(screen.getByText('Sin préstamos activos')).toBeInTheDocument();
});
