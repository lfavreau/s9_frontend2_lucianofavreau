import { obtenerGeneros, obtenerLibros } from './api';

afterEach(() => {
  delete global.fetch;
});

test('consulta libros y géneros desde REST', async () => {
  global.fetch = jest.fn()
    .mockResolvedValueOnce({ ok: true, json: async () => [{ id: 'lib-01' }] })
    .mockResolvedValueOnce({ ok: true, json: async () => ['Narrativa'] });
  await expect(obtenerLibros()).resolves.toEqual([{ id: 'lib-01' }]);
  await expect(obtenerGeneros()).resolves.toEqual(['Narrativa']);
  expect(global.fetch).toHaveBeenNthCalledWith(1, '/api/libros');
  expect(global.fetch).toHaveBeenNthCalledWith(2, '/api/generos');
});

test('informa errores de red', async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: false });
  await expect(obtenerLibros()).rejects.toThrow('No fue posible consultar');
});

test('rechaza respuestas inválidas', async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ resultado: [] }) });
  await expect(obtenerLibros()).rejects.toThrow('formato válido');
  await expect(obtenerGeneros()).rejects.toThrow('formato válido');
});
