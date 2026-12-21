import { Link } from 'react-router-dom';
import useLibros from '../hooks/useLibros';
import Estado from '../components/Estado';
import TarjetaLibro from '../components/TarjetaLibro';
import Icono from '../components/Icono';

export default function Inicio() {
  const { libros, cargando, error, reintentar } = useLibros();
  const copias = libros.reduce((suma, libro) => suma + libro.copiasTotales, 0);
  const prestadas = libros.reduce((suma, libro) => suma + libro.copiasPrestadas, 0);
  const categorias = new Set(libros.map((libro) => libro.genero)).size;

  return (
    <div className="space-y-12">
      <section className="hero-fondo relative overflow-hidden rounded-[28px] p-7 sm:p-12 lg:p-16 min-h-[370px] flex items-center">
        <div className="relative z-10 max-w-[630px]">
          <h1 className="text-2xl sm:text-4xl font-bold text-[#263a2f]">BIENVENIDO A TU BIBLIOTECA</h1>
          <p className="mt-5 text-[#567062] text-base">Explora nuestra colección.</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link to="/catalogo" className="inline-flex items-center gap-3 rounded-xl bg-[#274e3d] hover:bg-[#1d3b2e] text-white px-5 py-3 text-base font-bold transition-colors">Explorar catálogo <Icono nombre="flecha" size={18} /></Link>
            <Link to="/usuarios" className="inline-flex items-center gap-2 rounded-xl border border-[#a5c3aa] bg-white/50 hover:bg-white text-[#315744] px-5 py-3 text-base font-bold">Ver usuarios</Link>
          </div>
        </div>
        <div className="absolute right-12 top-1/2 hidden lg:block -translate-y-1/2 rotate-[12deg] opacity-20 text-[#396348]" aria-hidden="true"><Icono nombre="marca" size={160} /></div>
      </section>

      {cargando && <Estado titulo="Consultando la colección..." detalle="Estamos cargando la información desde el servicio REST." />}
      {error && <Estado tipo="error" titulo="No se pudo cargar el resumen" detalle={error} reintentar={reintentar} />}
      {!cargando && !error && (
        <>
          <section aria-label="Resumen de la biblioteca" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { valor: libros.length, texto: 'Títulos en catálogo' },
              { valor: categorias, texto: 'Géneros literarios' },
              { valor: copias - prestadas, texto: 'Copias disponibles' },
              { valor: prestadas, texto: 'Préstamos activos' }
            ].map((dato) => (
              <article key={dato.texto} className="rounded-2xl bg-white border border-[#e5e8e0] p-5 sm:p-6">
                <strong className="block text-2xl sm:text-4xl text-[#283b30]">{dato.valor}</strong>
                <span className="block text-[#738178] text-xs mt-2">{dato.texto}</span>
              </article>
            ))}
          </section>

          <section>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
              <h2 className="text-2xl font-bold text-[#28392f]">COLECCIÓN</h2>
              <Link to="/catalogo" className="inline-flex items-center gap-2 text-[#2c684c] font-bold text-base hover:underline">Ver todo el catálogo <Icono nombre="flecha" size={18} /></Link>
            </div>
            {libros.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{libros.slice(0, 3).map((libro) => <TarjetaLibro key={libro.id} libro={libro} />)}</div>
            ) : <Estado tipo="vacio" titulo="Aún no hay libros" detalle="El catálogo no contiene títulos disponibles para mostrar." />}
          </section>
        </>
      )}
    </div>
  );
}
