import { delay, graphql, http, HttpResponse } from 'msw';
import { generos, listarLibros, listarUsuarios, obtenerLibro, obtenerUsuario } from '../data/biblioteca';

export const handlers = [
  http.get('/api/libros', async () => {
    await delay(160);
    return HttpResponse.json(listarLibros());
  }),
  http.get('/api/generos', async () => {
    await delay(100);
    return HttpResponse.json(generos);
  }),
  graphql.query('DetalleLibro', async ({ variables }) => {
    await delay(130);
    return HttpResponse.json({ data: { libro: obtenerLibro(variables.id) } });
  }),
  graphql.query('ListadoUsuarios', async () => {
    await delay(140);
    return HttpResponse.json({ data: { usuarios: listarUsuarios() } });
  }),
  graphql.query('DetalleUsuario', async ({ variables }) => {
    await delay(120);
    return HttpResponse.json({ data: { usuario: obtenerUsuario(variables.id) } });
  })
];
