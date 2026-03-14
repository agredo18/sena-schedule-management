import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { MainLayout } from './layouts/MainLayout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import UsuariosPage from './pages/UsuariosPage';
import PersonasPage from './pages/PersonasPage';
import CursosPage from './pages/CursosPage';
import HorariosPage from './pages/HorariosPage';
import AmbientesPage from './pages/AmbientesPage';
import ProgramasPage from './pages/ProgramasPage';
import MisHorariosPage from './pages/MisHorariosPage';
import MiHorarioPage from './pages/MiHorarioPage';

// Route guard by role
const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  return user?.role === 'admin' ? <>{children}</> : <Navigate to="/" replace />;
};

const InstructorRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  return user?.role === 'instructor' || user?.role === 'admin' ? <>{children}</> : <Navigate to="/" replace />;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<MainLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="/usuarios" element={<AdminRoute><UsuariosPage /></AdminRoute>} />
        <Route path="/personas" element={<AdminRoute><PersonasPage /></AdminRoute>} />
        <Route path="/cursos" element={<AdminRoute><CursosPage /></AdminRoute>} />
        <Route path="/horarios" element={<AdminRoute><HorariosPage /></AdminRoute>} />
        <Route path="/ambientes" element={<AdminRoute><AmbientesPage /></AdminRoute>} />
        <Route path="/programas" element={<AdminRoute><ProgramasPage /></AdminRoute>} />
        <Route path="/mis-horarios" element={<InstructorRoute><MisHorariosPage /></InstructorRoute>} />
        <Route path="/mi-horario" element={<MiHorarioPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
