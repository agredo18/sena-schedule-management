import { NavLink } from 'react-router-dom';
import {
    Users,
    MapPin,
    FileText,
    CalendarDays,
    AlertCircle,
    BookOpen,
    Home
} from 'lucide-react';

export default function Sidebar() {
    const menuItems = [
        { name: 'Gestión de Usuarios', path: '/usuarios', icon: Users },
        { name: 'Gestión de Centros', path: '/centros', icon: MapPin },
        { name: 'Gestión de Fichas', path: '/fichas', icon: FileText },
        { name: 'Gestión de Horarios', path: '/horarios', icon: CalendarDays },
        { name: 'Solicitudes de Cambio', path: '/solicitudes', icon: AlertCircle },
        { name: 'Gestión de Áreas y Programas', path: '/areas', icon: BookOpen },
        { name: 'Gestión de Ambientes', path: '/ambientes', icon: Home },
    ];

    return (
        <div className="w-64 bg-white border-r h-full flex flex-col">
            {/* Brand area */}
            <div className="p-6 border-b flex items-center gap-3">
                <div className="w-8 h-8 rounded-full border-2 border-green-600 flex items-center justify-center text-green-600">
                    <CalendarDays size={20} />
                </div>
                <span className="font-bold text-lg tracking-wide">CHRONOGEST</span>
            </div>

            {/* User profile brief */}
            <div className="p-6 flex items-center gap-3 border-b">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white">
                    <Users size={20} />
                </div>
                <div>
                    <p className="text-sm font-bold text-gray-800">sergio ramos</p>
                    <p className="text-xs text-gray-500">Administración</p>
                </div>
            </div>

            {/* Navigation Links */}
            <div className="p-4 flex-1 overflow-y-auto">
                <p className="text-xs text-gray-500 mb-4 px-2 font-medium">Administración</p>
                <nav className="flex flex-col gap-1">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors ${isActive
                                        ? 'bg-green-50 text-green-700 font-medium'
                                        : 'text-gray-600 hover:bg-gray-50'
                                    }`
                                }
                            >
                                <Icon size={18} />
                                {item.name}
                            </NavLink>
                        );
                    })}
                </nav>
            </div>
        </div>
    );
}
