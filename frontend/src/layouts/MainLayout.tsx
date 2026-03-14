import React, { useState } from 'react';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard, Users, UserCheck, BookOpen, Calendar,
    Building2, Layers, LogOut, Menu, X, Clock, GraduationCap
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const adminMenu = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { id: 'usuarios', label: 'Usuarios', icon: Users, path: '/usuarios' },
    { id: 'personas', label: 'Personas', icon: UserCheck, path: '/personas' },
    { id: 'cursos', label: 'Cursos / Fichas', icon: GraduationCap, path: '/cursos' },
    { id: 'horarios', label: 'Horarios', icon: Calendar, path: '/horarios' },
    { id: 'ambientes', label: 'Ambientes', icon: Building2, path: '/ambientes' },
    { id: 'programas', label: 'Programas y Áreas', icon: Layers, path: '/programas' },
];
const instructorMenu = [
    { id: 'dashboard', label: 'Inicio', icon: LayoutDashboard, path: '/' },
    { id: 'mis-horarios', label: 'Mis Horarios', icon: Calendar, path: '/mis-horarios' },
];
const aprendizMenu = [
    { id: 'dashboard', label: 'Inicio', icon: LayoutDashboard, path: '/' },
    { id: 'mi-horario', label: 'Mi Horario', icon: BookOpen, path: '/mi-horario' },
];

export const MainLayout: React.FC = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(true);

    if (!isAuthenticated) return <Navigate to="/login" replace />;

    const menuItems =
        user?.role === 'admin' ? adminMenu :
            user?.role === 'instructor' ? instructorMenu : aprendizMenu;

    const roleLabel =
        user?.role === 'admin' ? 'Administrador' :
            user?.role === 'instructor' ? 'Instructor' : 'Aprendiz';

    const roleBg =
        user?.role === 'admin' ? 'bg-purple-100 text-purple-700' :
            user?.role === 'instructor' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700';

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const currentPath = window.location.pathname;

    return (
        <div className="min-h-screen flex bg-gray-50">
            {/* Sidebar */}
            <aside
                className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-white border-r border-gray-100 flex flex-col transition-all duration-300 shadow-sm flex-shrink-0`}
            >
                {/* Logo */}
                <div className="h-16 flex items-center px-4 border-b border-gray-100 gap-3">
                    <div className="w-8 h-8 bg-sena-green rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-white" />
                    </div>
                    {sidebarOpen && (
                        <div className="overflow-hidden">
                            <p className="font-bold text-gray-900 text-sm leading-tight">SENA</p>
                            <p className="text-xs text-gray-500 leading-tight">Gestión de Horarios</p>
                        </div>
                    )}
                </div>

                {/* Nav */}
                <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
                    {menuItems.map((item) => {
                        const isActive = currentPath === item.path || (item.path !== '/' && currentPath.startsWith(item.path));
                        return (
                            <button
                                key={item.id}
                                onClick={() => navigate(item.path)}
                                className={`sidebar-item w-full text-left ${isActive ? 'sidebar-item-active' : 'sidebar-item-inactive'}`}
                                title={!sidebarOpen ? item.label : undefined}
                            >
                                <item.icon className="w-5 h-5 flex-shrink-0" />
                                {sidebarOpen && <span className="truncate">{item.label}</span>}
                            </button>
                        );
                    })}
                </nav>

                {/* User info */}
                <div className="p-3 border-t border-gray-100">
                    {sidebarOpen && (
                        <div className="mb-2 px-2">
                            <p className="text-sm font-semibold text-gray-800 truncate">{user?.name}</p>
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${roleBg}`}>{roleLabel}</span>
                        </div>
                    )}
                    <button
                        onClick={handleLogout}
                        className="sidebar-item sidebar-item-inactive w-full text-red-500 hover:bg-red-50 hover:text-red-600"
                        title={!sidebarOpen ? 'Cerrar sesión' : undefined}
                    >
                        <LogOut className="w-5 h-5 flex-shrink-0" />
                        {sidebarOpen && <span>Cerrar sesión</span>}
                    </button>
                </div>
            </aside>

            {/* Main content */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Header */}
                <header className="h-16 bg-white border-b border-gray-100 flex items-center px-6 gap-4 shadow-sm">
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="text-gray-500 hover:text-gray-800 hover:bg-gray-100 w-9 h-9 flex items-center justify-center rounded-lg transition-all"
                    >
                        {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                    <div className="flex-1">
                        <h1 className="text-base font-semibold text-gray-800">
                            Sistema de Gestión de Horarios — SENA
                        </h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-sena-green flex items-center justify-center text-white text-sm font-bold">
                            {user?.name?.charAt(0).toUpperCase()}
                        </div>
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 p-6 overflow-y-auto">
                    <Outlet />
                </main>

                {/* Footer */}
                <footer className="bg-sena-blue text-white py-3 px-6 text-center text-xs">
                    © 2024 SENA — Centro de Formación Yamboro, Pitalito · ADSO 3063290
                </footer>
            </div>
        </div>
    );
};
