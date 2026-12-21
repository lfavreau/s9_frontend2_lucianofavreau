export default function Portada({ libro, grande = false }) {
  const imagen = libro.archivoPortada
    ? `${process.env.PUBLIC_URL || ''}${libro.archivoPortada}`
    : libro.portada;

  if (!imagen) return null;

  return (
    <img
      src={imagen}
      alt={`Portada de ${libro.titulo}`}
      loading={grande ? 'eager' : 'lazy'}
      className={grande
        ? 'block w-[245px] sm:w-[270px] max-w-full h-auto object-contain'
        : 'block w-[104px] h-[156px] shrink-0 object-contain'}
    />
  );
}
