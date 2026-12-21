import { formatearFecha, normalizarTexto, textoCopias } from './formatos';

test('formatea fechas y resuelve valores vacíos', () => {
  expect(formatearFecha('')).toBe('Sin fecha');
  expect(formatearFecha('2027-01-12')).toMatch(/12.*2027/);
});

test('normaliza búsquedas y presenta cantidades', () => {
  expect(normalizarTexto('FANTASÍA')).toBe('fantasia');
  expect(textoCopias(1)).toBe('1 copia');
  expect(textoCopias(3)).toBe('3 copias');
});
