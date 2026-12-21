import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Inicio from './pages/Inicio';
import Catalogo from './pages/Catalogo';
import DetalleLibro from './pages/DetalleLibro';
import Usuarios from './pages/Usuarios';
import DetalleUsuario from './pages/DetalleUsuario';
import NoEncontrado from './pages/NoEncontrado';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/libros/:id" element={<DetalleLibro />} />
        <Route path="/usuarios" element={<Usuarios />} />
        <Route path="/usuarios/:id" element={<DetalleUsuario />} />
        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  );
}
