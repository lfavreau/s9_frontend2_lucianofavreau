import { useEffect, useState } from 'react';
import { obtenerLibros } from '../services/api';

export default function useLibros() {
  const [estado, setEstado] = useState({ libros: [], cargando: true, error: '' });
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    let vigente = true;
    setEstado((actual) => ({ ...actual, cargando: true, error: '' }));
    obtenerLibros()
      .then((libros) => {
        if (vigente) setEstado({ libros, cargando: false, error: '' });
      })
      .catch(() => {
        if (vigente) setEstado({ libros: [], cargando: false, error: 'No se pudo consultar el catálogo de la biblioteca.' });
      });
    return () => {
      vigente = false;
    };
  }, [intento]);

  return { ...estado, reintentar: () => setIntento((actual) => actual + 1) };
}
