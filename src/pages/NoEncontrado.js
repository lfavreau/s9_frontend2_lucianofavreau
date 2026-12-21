import { Link } from 'react-router-dom';
import Icono from '../components/Icono';

export default function NoEncontrado() {
  return (
    <section className="text-center bg-white rounded-2xl border border-[#e3e8e1] py-20 px-6">
      <div className="text-4xl font-bold text-[#b8d0ba]">404</div>
      <h1 className="text-2xl font-bold text-[#2c4032] mt-4">Página no encontrada</h1>
      <p className="text-[#7c897f] text-base mt-3">La dirección solicitada no existe en la biblioteca.</p>
      <Link to="/" className="inline-flex items-center gap-2 bg-[#2c5e46] text-white rounded-lg px-5 py-3 text-base font-bold mt-7"><Icono nombre="atras" size={17} />Volver al inicio</Link>
    </section>
  );
}
