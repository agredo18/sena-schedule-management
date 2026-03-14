import { LogOut } from 'lucide-react';

export default function Header() {
    return (
        <header className="flex justify-between items-center p-6 bg-white border-b sticky top-0 z-10">
            <div className="flex-1 text-center">
                <h1 className="text-3xl font-bold text-gray-800 tracking-tight">CHRONOGEST.com</h1>
                <p className="text-sm text-gray-500 mt-1">Sistema de Gestión de Horarios - SENA</p>
            </div>
            <button className="text-gray-500 hover:text-gray-800 flex items-center gap-2 text-sm font-medium transition-colors">
                <LogOut size={16} />
                Cerrar Sesión
            </button>
        </header>
    );
}
