import { render, screen } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import catalogoReducer from './features/catalogo/catalogoSlice';

function montar(ruta) {
  const store = configureStore({ reducer: { catalogo: catalogoReducer } });
  return render(<Provider store={store}><MemoryRouter initialEntries={[ruta]}><App /></MemoryRouter></Provider>);
}

test('configura la navegación hacia catálogo y usuarios', () => {
  montar('/pagina-no-existe');
  expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: 'Navegación principal' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Catálogo' })).toHaveAttribute('href', '/catalogo');
  expect(screen.getByRole('link', { name: 'Usuarios' })).toHaveAttribute('href', '/usuarios');
  expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/');
});
