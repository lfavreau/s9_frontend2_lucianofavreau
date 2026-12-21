import Icono from './Icono';

export default function Estado({ tipo = 'cargando', titulo, detalle, reintentar }) {
  const error = tipo === 'error';
  return (
    <section className="rounded-2xl border border-[#e2e6de] bg-white p-9 sm:p-12 text-center" role={error ? 'alert' : 'status'}>
      <div className={`w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-5 ${error ? 'bg-[#fcece5] text-[#a64c30]' : 'bg-[#e8f2e7] text-[#28614c]'}`}>
        {tipo === 'cargando' ? <span className="w-6 h-6 rounded-full border-[3px] border-[#c5dfcb] border-t-[#28614c] animate-spin" aria-hidden="true" /> : <Icono nombre={error ? 'alerta' : 'libro'} size={27} />}
      </div>
      <h2 className="text-2xl font-bold text-[#27352f]">{titulo}</h2>
      {detalle && <p className="mt-2 text-base text-[#6a7972] max-w-md mx-auto">{detalle}</p>}
      {reintentar && <button type="button" onClick={reintentar} className="mt-5 bg-[#214d3e] text-white rounded-lg px-5 py-2.5 text-base font-bold hover:bg-[#16392d]">Reintentar</button>}
    </section>
  );
}
