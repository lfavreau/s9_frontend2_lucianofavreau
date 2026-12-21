import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { CONSULTAR_USUARIOS } from '../graphql/queries';
import Estado from '../components/Estado';
import Icono from '../components/Icono';
import { normalizarTexto } from '../utils/formatos';

export default function Usuarios() {
  const [busqueda, setBusqueda] = useState('');
  const { data, loading, error, refetch } = useQuery(CONSULTAR_USUARIOS, { notifyOnNetworkStatusChange: true });
  const usuarios = data?.usuarios || [];
  const visibles = usuarios.filter((usuario) => normalizarTexto(`${usuario.nombre} ${usuario.numeroSocio}`).includes(normalizarTexto(busqueda)));

  return (
    <div>
      <div className="max-w-3xl mb-8">
        <h1 className="text-2xl sm:text-4xl font-bold text-[#25382d]">Usuarios y Préstamos</h1>
        <p className="text-base text-[#718077] mt-4">Consulta estado de ejemplares y fechas de devolución</p>
      </div>
      <div className="bg-white border border-[#e4e9e1] rounded-2xl p-4 sm:p-5 mb-8">
        <label htmlFor="buscar-usuarios" className="block text-xs uppercase font-bold text-[#687a6e] mb-2">Buscar usuario</label>
        <div className="relative"><Icono nombre="buscar" size={20} className="absolute top-1/2 -translate-y-1/2 left-4 text-[#91a096]" /><input id="buscar-usuarios" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} type="search" className="bg-[#fafbf8] rounded-xl border border-[#e3e8df] w-full pl-12 pr-4 py-3 text-base focus:border-[#71977e] outline-none" placeholder="Nombre o número de socio..." /></div>
      </div>
      {loading && <Estado titulo="Cargando usuarios..." detalle="Consultando los préstamos mediante GraphQL." />}
      {!loading && error && <Estado tipo="error" titulo="No se pudieron cargar los usuarios" detalle={error.message} reintentar={() => refetch()} />}
      {!loading && !error && <>
        <p className="text-xs text-[#7a897f] mb-5">{visibles.length} {visibles.length === 1 ? 'usuario encontrado' : 'usuarios encontrados'}</p>
        {visibles.length ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visibles.map((usuario) => (
              <article key={usuario.id} className="bg-white rounded-2xl border border-[#e4e9e0] p-6 flex flex-col">
                <div className="w-12 h-12 rounded-2xl bg-[#eaf1e7] text-[#2b6346] flex justify-center items-center mb-5"><Icono nombre="usuarios" size={24} /></div>
                <h2 className="text-2xl font-bold text-[#304236]">{usuario.nombre}</h2>
                <p className="text-xs text-[#8b978d] mt-1">{usuario.numeroSocio}</p>
                <div className="border-t border-[#edf0e9] pt-4 mt-5 flex-1">
                  <span className="text-xs font-bold text-[#2e6e50]">{usuario.prestamos.length} {usuario.prestamos.length === 1 ? 'préstamo activo' : 'préstamos activos'}</span>
                  <div className="mt-3 space-y-2">{usuario.prestamos.length ? usuario.prestamos.slice(0, 2).map((prestamo) => <p className="text-xs text-[#78867b]" key={prestamo.id}>· {prestamo.libro.titulo}</p>) : <p className="text-xs text-[#7a897d]">Sin préstamos activos</p>}</div>
                </div>
                <Link to={`/usuarios/${usuario.id}`} className="mt-5 rounded-lg bg-[#f0f5ed] text-[#2c6146] font-bold text-base px-4 py-2.5 flex items-center justify-between hover:bg-[#e0ebdf]">Ver préstamos <Icono nombre="flecha" size={18} /></Link>
              </article>
            ))}
          </div>
        ) : <Estado tipo="vacio" titulo="No se encontraron usuarios" detalle="Prueba con otro nombre o número de socio." />}
      </>}
    </div>
  );
}
