import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './components/Layout/DashboardLayout';
import Usuarios from './pages/Usuarios/Usuarios';
import Areas from './pages/Areas/Areas';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/usuarios" replace />} />
          <Route path="usuarios" element={<Usuarios />} />
          <Route path="areas" element={<Areas />} />
          {/* Otras rutas se pueden agregar aquí */}
          <Route path="*" element={<div className="p-4 text-center text-gray-500">Página en construcción</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
