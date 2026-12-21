export function formatearFecha(valor) {
  if (!valor) return 'Sin fecha';
  return new Intl.DateTimeFormat('es-CL', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(`${valor}T12:00:00Z`));
}

export function textoCopias(cantidad) {
  return `${cantidad} ${cantidad === 1 ? 'copia' : 'copias'}`;
}

export function normalizarTexto(valor) {
  return valor.toLocaleLowerCase('es-CL').normalize('NFD').replace(/[̀-ͯ]/g, '');
}
