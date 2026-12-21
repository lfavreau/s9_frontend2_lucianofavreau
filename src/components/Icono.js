const trazos = {
  libro: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /><path d="M8 7h8M8 11h6" /></>,
  biblioteca: <><path d="M3 10 12 4l9 6" /><path d="M5 10v10h14V10" /><path d="M9 20v-7h6v7" /><path d="M3 20h18" /></>,
  usuarios: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  flecha: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  atras: <><path d="m12 19-7-7 7-7M5 12h14" /></>,
  buscar: <><circle cx="11" cy="11" r="7" /><path d="m16 16 5 5" /></>,
  calendario: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
  ejemplares: <><rect x="4" y="4" width="12" height="16" rx="2" /><path d="M8 8h4M8 12h4M18 7h2v14H8" /></>,
  reloj: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  filtro: <><path d="M4 7h16M7 12h10M10 17h4" /></>,
  marca: <><path d="M2 5.5C5 3.5 8 3.5 12 5v15c-4-1.5-7-1.5-10 .5Z" /><path d="M22 5.5c-3-2-6-2-10-.5v15c4-1.5 7-1.5 10 .5Z" /></>,
  check: <path d="m4 12 5 5L20 6" />,
  alerta: <><circle cx="12" cy="12" r="10" /><path d="M12 7v6M12 17h.01" /></>
};

export default function Icono({ nombre, size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {trazos[nombre] || trazos.libro}
    </svg>
  );
}
