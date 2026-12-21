import { fireEvent, render, screen } from '@testing-library/react';
import Estado from './Estado';

test('presenta un estado de carga', () => {
  render(<Estado titulo="Cargando catálogo..." />);
  expect(screen.getByRole('status')).toHaveTextContent('Cargando catálogo...');
});

test('presenta errores y permite reintentar', () => {
  const reintentar = jest.fn();
  render(<Estado tipo="error" titulo="No se pudo cargar" detalle="Error de red" reintentar={reintentar} />);
  expect(screen.getByRole('alert')).toHaveTextContent('Error de red');
  fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
  expect(reintentar).toHaveBeenCalledTimes(1);
});
