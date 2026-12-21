import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { CONSULTAR_LIBRO } from '../graphql/queries';
import Estado from '../components/Estado';
import Portada from '../components/Portada';
import PrestamoFila from '../components/PrestamoFila';
import Icono from '../components/Icono';

export default function DetalleLibro() {
  const { id } = useParams();
  const { data, loading, error, refetch } = useQuery(CONSULTAR_LIBRO, { variables: { id }, notifyOnNetworkStatusChange: true });
  const libro = data?.libro;

  return (
    <div>
      <Link to="/catalogo" className="inline-flex items-center gap-2 text-[#537064] text-base font-bold hover:text-[#294f3e] mb-8"><Icono nombre="atras" size={18} />Volver al catálogo</Link>
      {loading && <Estado titulo="Consultando libro..." detalle="Recuperando los detalles desde GraphQL." />}
      {!loading && error && <Estado tipo="error" titulo="No fue posible consultar el libro" detalle={error.message} reintentar={() => refetch()} />}
      {!loading && !error && !libro && <Estado tipo="vacio" titulo="Libro no encontrado" detalle="El libro solicitado no forma parte del catálogo." />}
      {!loading && !error && libro && (
        <>
          <div className="bg-white rounded-[24px] border border-[#e3e7df] p-6 sm:p-9 flex flex-col sm:flex-row gap-8 sm:gap-11">
            <div className="mx-auto sm:mx-0 flex-shrink-0"><Portada libro={libro} grande /></div>
            <div className="flex-1 min-w-0">
              <span className="text-xs uppercase font-bold text-[#b26f50]">{libro.genero}</span>
              <h1 className="text-2xl sm:text-4xl font-bold text-[#2b3b2f] mt-3">{libro.titulo}</h1>
              <p className="text-base text-[#78847b] mt-3">{libro.autor}</p>
              <p className="text-base text-[#637269] max-w-xl mt-7">{libro.sinopsis}</p>
              <dl className="mt-7 flex flex-wrap gap-7 border-y border-[#ecf0e9] py-5 text-base">
                <div><dt className="text-xs text-[#95a198]">ISBN</dt><dd className="text-[#415549] font-bold mt-1">{libro.isbn}</dd></div>
                <div><dt className="text-xs text-[#95a198]">Año</dt><dd className="text-[#415549] font-bold mt-1">{libro.anio}</dd></div>
                <div><dt className="text-xs text-[#95a198]">Género</dt><dd className="text-[#415549] font-bold mt-1">{libro.genero}</dd></div>
              </dl>
              {libro.referencia && (
                <a
                  href={libro.referencia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center mt-5 text-base font-bold text-[#30644a] hover:underline"
                >
                  Consultar edición del libro ↗
                </a>
              )}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-7" aria-label="Estado de los ejemplares">
                {[
                  { numero: libro.copiasTotales, texto: 'Totales' },
                  { numero: libro.copiasPrestadas, texto: 'Prestadas' },
                  { numero: libro.copiasDisponibles, texto: 'Disponibles' }
                  
                ].map((dato) => <div key={dato.texto} className="rounded-xl bg-[#f3f7f0] p-3 sm:p-4 text-center"><strong className="text-2xl text-[#30644a]">{dato.numero}</strong><span className="block mt-1 text-xs text-[#698072]">{dato.texto}</span></div>)}
              </div>
            </div>
          </div>
          <section className="mt-9 bg-white rounded-2xl border border-[#e3e7df] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e8ece6] pb-4">
              <div><span className="text-xs uppercase text-[#b26f50] font-bold">Circulación</span><h2 className="text-2xl font-bold mt-1 text-[#293d31]">Préstamos activos</h2></div>
              <span className="rounded-full bg-[#ecf4ec] px-4 py-1.5 text-xs font-bold text-[#3f7253]">{libro.copiasPrestadas} {libro.copiasPrestadas === 1 ? 'préstamo' : 'préstamos'}</span>
            </div>
            {libro.prestamosActivos.length ? libro.prestamosActivos.map((prestamo) => <PrestamoFila key={prestamo.id} prestamo={prestamo} />) : <p className="py-6 text-base text-[#728178]">Este libro no tiene préstamos activos.</p>}
          </section>
        </>
      )}
    </div>
  );
}
