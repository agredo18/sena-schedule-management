import { BookOpen, FolderOpen, Plus } from 'lucide-react';

export default function Areas() {
    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8 max-w-5xl mx-auto my-4 h-[calc(100vh-140px)] flex flex-col">
            {/* Cabecera de la sección */}
            <div className="flex justify-between items-center pb-6 border-b border-gray-100 shrink-0">
                <div>
                    <h2 className="text-xl font-bold flex items-center text-gray-800 tracking-tight">
                        <BookOpen className="text-green-600 mr-3" size={24} />
                        Gestión de Áreas y Programas
                    </h2>
                    <p className="text-sm text-gray-400 mt-1">Organiza las áreas de formación y sus programas</p>
                </div>

                <div className="flex items-center gap-6 text-right">
                    <div className="text-sm font-medium">
                        <div className="text-gray-900 font-bold">0 <span className="text-gray-500 font-normal">áreas</span></div>
                        <div className="text-gray-900 font-bold">0 <span className="text-gray-500 font-normal">programas</span></div>
                    </div>
                    <button
                        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg transition-colors flex items-center gap-2 font-medium text-sm shadow-sm"
                    >
                        <Plus size={18} />
                        Nueva Área
                    </button>
                </div>
            </div>

            {/* Estado Vacío  */}
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400 bg-gray-50/30 rounded-xl mt-6 border border-dashed border-gray-200">
                <FolderOpen size={64} className="mb-4 text-gray-300 stroke-[1.5]" />
                <p className="text-gray-500 text-lg mb-1">No hay áreas registradas</p>
                <p className="text-sm text-gray-400">Crea tu primera área de formación para comenzar</p>
            </div>

        </div>
    );
}
