export default function ResumenCopias({ libro }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
      <span className="font-bold text-[#2c7758]">{libro.copiasDisponibles} disponibles</span>
      <span className="text-[#687770]">{libro.copiasPrestadas} prestadas</span>
    </div>
  );
}
