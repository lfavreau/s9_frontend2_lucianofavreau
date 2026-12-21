import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { CONSULTAR_USUARIO } from '../graphql/queries';
import Estado from '../components/Estado';
import PrestamoFila from '../components/PrestamoFila';
import Icono from '../components/Icono';

export default function DetalleUsuario() {
  const { id } = useParams();
  const { data, loading, error, refetch } = useQuery(CONSULTAR_USUARIO, { variables: { id }, notifyOnNetworkStatusChange: true });
  const usuario = data?.usuario;

  return (
    <div>
      <Link to="/usuarios" className="inline-flex items-center gap-2 text-[#537064] text-base font-bold hover:text-[#294f3e] mb-8"><Icono nombre="atras" size={18} />Volver a usuarios</Link>
      {loading && <Estado titulo="Consultando usuario..." detalle="Recuperando los préstamos desde GraphQL." />}
      {!loading && error && <Estado tipo="error" titulo="No fue posible consultar el usuario" detalle={error.message} reintentar={() => refetch()} />}
      {!loading && !error && !usuario && <Estado tipo="vacio" titulo="Usuario no encontrado" detalle="El usuario solicitado no aparece en el registro." />}
      {!loading && !error && usuario && <>
        <section className="rounded-2xl bg-[#e8f0e5] p-7 sm:p-10">
          <span className="inline-flex items-center gap-2 text-[#3a7859] uppercase text-xs font-bold"><Icono nombre="usuarios" size={18} />Ficha de lector</span>
          <h1 className="text-2xl sm:text-4xl text-[#2c4233] font-bold mt-4">{usuario.nombre}</h1>
          <p className="mt-2 text-base text-[#647d69]">Número de socio: {usuario.numeroSocio}</p>
          <div className="inline-flex items-center gap-2 mt-6 rounded-lg bg-white/80 text-[#376b4e] px-4 py-2.5 font-bold text-base"><Icono nombre="ejemplares" size={18} />{usuario.prestamos.length} {usuario.prestamos.length === 1 ? 'préstamo activo' : 'préstamos activos'}</div>
        </section>
        <section className="bg-white rounded-2xl border border-[#e3e7df] p-6 sm:p-8 mt-8">
          <div className="pb-5 border-b border-[#e8ece6]"><span className="text-xs uppercase font-bold text-[#a66b50]">Registro de circulación</span><h2 className="text-2xl font-bold text-[#2c3e32] mt-1">Libros actualmente prestados</h2></div>
          {usuario.prestamos.length ? usuario.prestamos.map((prestamo) => <PrestamoFila key={prestamo.id} mostrar="libro" prestamo={prestamo} />) : <p className="text-base text-[#728178] py-7">Este usuario no tiene libros en préstamo.</p>}
        </section>
      </>}
    </div>
  );
}
