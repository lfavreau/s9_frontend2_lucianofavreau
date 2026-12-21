import { NavLink, Link, Outlet } from 'react-router-dom';
import Icono from './Icono';

const menu = [
  { to: '/', texto: 'Inicio', end: true },
  { to: '/catalogo', texto: 'Catálogo' },
  { to: '/usuarios', texto: 'Usuarios' }
];

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#f8f7f3] text-[#25312f] flex flex-col">
      <div className="bg-[#22332e] text-[#e9eee7] text-xs uppercase">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-2 flex justify-between gap-4">
          <span>Biblioteca · Lecturas para Todos</span>
          <span className="hidden sm:inline">Consulta de catálogo y préstamos</span>
        </div>
      </div>
      <header className="bg-white border-b border-[#e4e6df]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 min-h-20 py-4 flex flex-wrap items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 no-underline group" aria-label="Lecturas para Todos, ir al inicio">
            <span className="h-11 w-11 rounded-xl bg-[#cce4cf] text-[#214d3e] flex items-center justify-center group-hover:bg-[#b7d8c1] transition-colors"><Icono nombre="marca" size={25} /></span>
            <span className="leading-tight font-bold text-base text-[#25312f]">lecturas<span className="text-[#c26e4c]">.</span><span className="block text-xs font-normal uppercase text-[#62726d] mt-0.5">para todos</span></span>
          </Link>
          <nav className="flex items-center gap-1 sm:gap-2" aria-label="Navegación principal">
            {menu.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `px-3 sm:px-5 py-2.5 rounded-lg text-base font-bold no-underline transition-colors ${isActive ? 'bg-[#e8f2e7] text-[#205a44]' : 'text-[#5c6c66] hover:bg-[#f1f3ef] hover:text-[#22332e]'}`}>
                {item.texto}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="flex-1 w-full max-w-6xl mx-auto px-5 sm:px-8 py-9 sm:py-12">
        <Outlet />
      </main>
      <footer className="border-t border-[#e1e5df] bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-7 flex flex-col sm:flex-row justify-between gap-3 text-xs text-[#6e7c76]">
          <span className="font-normal">Lecturas para Todos · Sistema de consulta bibliotecaria</span>
          <span>Frontend II Luciano Favreau</span>
        </div>
      </footer>
    </div>
  );
}
