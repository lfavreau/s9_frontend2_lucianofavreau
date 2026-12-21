import { Link } from 'react-router-dom';
import Portada from './Portada';
import ResumenCopias from './ResumenCopias';
import Icono from './Icono';

export default function TarjetaLibro({ libro }) {
  return (
    <article className="bg-white rounded-2xl border border-[#e5e8e2] p-5 flex flex-col shadow-[0_6px_24px_rgba(29,53,43,.03)] hover:shadow-[0_10px_30px_rgba(29,53,43,.08)] transition-shadow">
      <div className="flex gap-4">
        <Portada libro={libro} />
        <div className="flex flex-col min-w-0 flex-1">
          <span className="text-xs uppercase font-bold text-[#aa694f]">{libro.genero}</span>
          <h3 className="text-base leading-tight text-[#2b3531] font-bold mt-1">{libro.titulo}</h3>
          <p className="text-xs text-[#728079] mt-2">{libro.autor}</p>
          <p className="text-xs text-[#8a9790] mt-auto pt-2">ISBN {libro.isbn}</p>
        </div>
      </div>
      <div className="border-t border-[#edf0e9] mt-4 pt-4"><ResumenCopias libro={libro} /></div>
      <div className="mt-3 min-h-9">
        {libro.prestamosActivos.length > 0 ? (
          <p className="text-xs text-[#687770]">En préstamo: {libro.prestamosActivos.map((prestamo) => prestamo.usuario.nombre).join(', ')}</p>
        ) : (
          <p className="text-xs text-[#73827a]">Sin préstamos activos</p>
        )}
      </div>
      <Link className="mt-4 flex items-center justify-between gap-3 rounded-lg bg-[#eff4ec] text-[#275640] px-4 py-2.5 text-base font-bold hover:bg-[#e0ecdd] transition-colors" to={`/libros/${libro.id}`}>
        Ver detalle <Icono nombre="flecha" size={17} />
      </Link>
    </article>
  );
}
