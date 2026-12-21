import { generos, librosBase, prestamosBase, listarLibros, obtenerLibro, listarUsuarios, obtenerUsuario } from './biblioteca';

test('mantiene un catálogo coherente por género con ISBN únicos', () => {
  expect(librosBase).toHaveLength(25);
  expect(new Set(librosBase.map((libro) => libro.isbn)).size).toBe(25);
  generos.forEach((genero) => {
    expect(librosBase.filter((libro) => libro.genero === genero).length).toBeLessThanOrEqual(10);
  });
});

test('calcula ejemplares y vincula los préstamos activos con lectores', () => {
  const libros = listarLibros();
  expect(libros.reduce((total, libro) => total + libro.copiasPrestadas, 0)).toBe(prestamosBase.length);
  libros.forEach((libro) => {
    expect(libro.copiasPrestadas + libro.copiasDisponibles).toBe(libro.copiasTotales);
    expect(libro.copiasDisponibles).toBeGreaterThanOrEqual(0);
    libro.prestamosActivos.forEach((prestamo) => expect(prestamo.usuario.nombre).toBeTruthy());
  });
  expect(obtenerLibro('lib-01').prestamosActivos).toHaveLength(2);
  expect(obtenerLibro('no-existe')).toBeNull();
});

test('asocia los préstamos a cada usuario', () => {
  const usuarios = listarUsuarios();
  expect(usuarios).toHaveLength(9);
  expect(usuarios.reduce((total, usuario) => total + usuario.prestamos.length, 0)).toBe(prestamosBase.length);
  expect(obtenerUsuario('usr-01').prestamos).toHaveLength(2);
  expect(obtenerUsuario('no-existe')).toBeNull();
});
