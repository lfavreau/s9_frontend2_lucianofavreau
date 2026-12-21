import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { cambiarBusqueda, cambiarGenero, reiniciarFiltros, seleccionarFiltros } from '../features/catalogo/catalogoSlice';
import { obtenerGeneros } from '../services/api';
import useLibros from '../hooks/useLibros';
import Estado from '../components/Estado';
import TarjetaLibro from '../components/TarjetaLibro';
import Icono from '../components/Icono';
import { normalizarTexto } from '../utils/formatos';

export default function Catalogo() {
  const dispatch = useDispatch();
  const { genero, busqueda } = useSelector(seleccionarFiltros);
  const { libros, cargando, error, reintentar } = useLibros();
  const [generos, setGeneros] = useState([]);
  const [errorGeneros, setErrorGeneros] = useState('');
  const [intentoGeneros, setIntentoGeneros] = useState(0);

  useEffect(() => {
    let vigente = true;
    obtenerGeneros()
      .then((lista) => { if (vigente) { setGeneros(lista); setErrorGeneros(''); } })
      .catch(() => { if (vigente) setErrorGeneros('No se pudieron cargar los géneros literarios.'); });
    return () => { vigente = false; };
  }, [intentoGeneros]);

  const grupos = useMemo(() => {
    const texto = normalizarTexto(busqueda.trim());
    return generos
      .filter((nombre) => genero === 'Todos' || genero === nombre)
      .map((nombre) => ({
        nombre,
        libros: libros.filter((libro) => libro.genero === nombre &&
          normalizarTexto(`${libro.titulo} ${libro.autor} ${libro.isbn}`).includes(texto)).slice(0, 10)
      }))
      .filter((grupo) => grupo.libros.length > 0);
  }, [libros, generos, genero, busqueda]);

  const totalMostrado = grupos.reduce((suma, grupo) => suma + grupo.libros.length, 0);
  const reintentarTodo = () => { reintentar(); setIntentoGeneros((n) => n + 1); };

  return (
    <div>
      <div className="mb-9 max-w-3xl">
        <h1 className="text-2xl sm:text-4xl font-bold text-[#25382d]">NUESTRO CATÁLOGO</h1>
        <p className="text-base text-[#718077] mt-4">Explora títulos por género, autor, ISBN y consulta el estado de sus ejemplares.</p>
      </div>

      <div className="rounded-2xl bg-white border border-[#e4e9e2] p-4 sm:p-5 mb-9">
        <label htmlFor="buscar-libros" className="text-xs font-bold uppercase text-[#687a6e]">Buscar libros</label>
        <div className="relative mt-2">
          <Icono nombre="buscar" size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#92a097]" />
          <input id="buscar-libros" type="search" value={busqueda} onChange={(e) => dispatch(cambiarBusqueda(e.target.value))} placeholder="Título, autor o ISBN..." className="w-full rounded-xl border border-[#e1e6df] bg-[#fafbf8] pl-12 pr-4 py-3 text-base text-[#2e4035] outline-none focus:border-[#72977d]" />
        </div>
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filtrar por género">
          {['Todos', ...generos].map((nombre) => (
            <button key={nombre} type="button" aria-pressed={genero === nombre} onClick={() => dispatch(cambiarGenero(nombre))} className={`px-4 py-2 text-xs sm:text-base font-bold rounded-lg border transition-colors ${genero === nombre ? 'bg-[#294f3e] border-[#294f3e] text-white' : 'bg-white border-[#e4e8df] text-[#66746c] hover:bg-[#f1f5ef]'}`}>
              {nombre}
            </button>
          ))}
        </div>
      </div>

      {cargando && <Estado titulo="Cargando catálogo..." detalle="Consultando el servicio REST de libros." />}
      {!cargando && (error || errorGeneros) && <Estado tipo="error" titulo="Error al consultar el catálogo" detalle={error || errorGeneros} reintentar={reintentarTodo} />}
      {!cargando && !error && !errorGeneros && (
        <>
          <div className="flex justify-between items-center gap-4 mb-6">
            <p className="text-base text-[#78857d]">{totalMostrado} {totalMostrado === 1 ? 'libro encontrado' : 'libros encontrados'}</p>
            {(genero !== 'Todos' || busqueda) && <button type="button" onClick={() => dispatch(reiniciarFiltros())} className="text-base font-bold text-[#2d6a50] hover:underline">Limpiar filtros</button>}
          </div>
          {grupos.length > 0 ? (
            <div className="space-y-11">
              {grupos.map((grupo) => (
                <section key={grupo.nombre} aria-label={`Libros de ${grupo.nombre}`}>
                  <div className="flex items-center gap-4 mb-5">
                    <h2 className="text-2xl font-bold text-[#2d4033]">{grupo.nombre}</h2>
                    <span className="text-xs text-[#8b998d]">{grupo.libros.length} títulos</span>
                    <span className="h-px bg-[#e0e6df] flex-1" />
                  </div>
                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{grupo.libros.map((libro) => <TarjetaLibro key={libro.id} libro={libro} />)}</div>
                </section>
              ))}
            </div>
          ) : <Estado tipo="vacio" titulo="No se encontraron libros" detalle="Prueba con otro título, autor o género literario." />}
        </>
      )}
    </div>
  );
}
