import { useState } from 'react';
import { Users, UserPlus, FolderOpen } from 'lucide-react';
import ModalRegistroUsuario from '../../components/Modals/ModalRegistroUsuario';

export default function Usuarios() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8 max-w-5xl mx-auto my-4 h-[calc(100vh-140px)] flex flex-col">
            {/* Cabecera de la sección */}
            <div className="flex justify-between items-center pb-6 border-b border-gray-100 shrink-0">
                <h2 className="text-xl font-bold flex items-center text-gray-800 tracking-tight">
                    <Users className="text-green-600 mr-3" size={24} />
                    Gestión de Usuarios
                </h2>
                <div className="flex items-center gap-6">
                    <span className="text-sm text-gray-500 font-medium">Total: <span className="text-gray-900 font-bold">0</span> usuarios</span>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg transition-colors flex items-center gap-2 font-medium text-sm shadow-sm"
                    >
                        <UserPlus size={18} />
                        Nuevo Usuario
                    </button>
                </div>
            </div>

            {/* Estado Vacío - Ocupa el resto del espacio y centra su contenido */}
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                <FolderOpen size={64} className="mb-4 text-gray-300 stroke-[1.5]" />
                <p className="text-gray-500 text-lg">No hay usuarios registrados</p>
            </div>

            {/* Renderizar Modal */}
            {isModalOpen && <ModalRegistroUsuario onClose={() => setIsModalOpen(false)} />}
        </div>
    );
}
