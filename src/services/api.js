async function solicitar(ruta) {
  const respuesta = await fetch(ruta);
  if (!respuesta.ok) {
    throw new Error('No fue posible consultar el catálogo.');
  }
  return respuesta.json();
}

export async function obtenerLibros() {
  const datos = await solicitar('/api/libros');
  if (!Array.isArray(datos)) {
    throw new Error('El catálogo no tiene un formato válido.');
  }
  return datos;
}

export async function obtenerGeneros() {
  const datos = await solicitar('/api/generos');
  if (!Array.isArray(datos)) {
    throw new Error('Los géneros no tienen un formato válido.');
  }
  return datos;
}
