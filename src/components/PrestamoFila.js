import { Link } from 'react-router-dom';
import { formatearFecha } from '../utils/formatos';
import Icono from './Icono';

export default function PrestamoFila({ prestamo, mostrar = 'usuario' }) {
  const usuario = mostrar === 'usuario';
  const nombre = usuario ? prestamo.usuario.nombre : prestamo.libro.titulo;
  const vinculo = usuario ? `/usuarios/${prestamo.usuario.id}` : `/libros/${prestamo.libro.id}`;
  const subtitulo = usuario ? prestamo.usuario.numeroSocio : `${prestamo.libro.autor} · ISBN ${prestamo.libro.isbn}`;
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-4 border-b border-[#ecede9] last:border-b-0">
      <div className="min-w-0">
        <Link to={vinculo} className="text-base font-bold text-[#255946] hover:underline">{nombre}</Link>
        <p className="text-xs text-[#819088] mt-1">{subtitulo}</p>
      </div>
      <div className="flex flex-wrap gap-4 text-xs text-[#66746e] sm:text-right">
        <span><span className="block text-[#9ba59f] text-xs uppercase">Préstamo</span>{formatearFecha(prestamo.fechaPrestamo)}</span>
        <span><span className="block text-[#9ba59f] text-xs uppercase">Devolución</span>{formatearFecha(prestamo.fechaDevolucion)}</span>
        <span className="self-center text-[#b0bbb2]"><Icono nombre="flecha" size={17} /></span>
      </div>
    </div>
  );
}
