import { useForm } from 'react-hook-form';
import { X, Eye } from 'lucide-react';

export default function ModalRegistroUsuario({ onClose }) {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = (data) => {
        console.log(data);
        // TODO: Connect to backend API
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl w-full max-w-[650px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">

                {/* Header */}
                <div className="flex justify-between items-center p-5 px-6 border-b border-gray-100 shrink-0">
                    <h3 className="text-xl font-bold text-gray-800 tracking-tight">Registrar Usuario</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-700 transition-colors p-1 hover:bg-gray-100 rounded-md"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Form Content */}
                <div className="p-6 overflow-y-auto w-full">
                    <form id="registro-form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                            {/* Usuario */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Usuario *</label>
                                <input
                                    type="text"
                                    placeholder="Ingrese usuario"
                                    className={`w-full border rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all text-sm ${errors.usuario ? 'border-red-500' : 'border-gray-200'}`}
                                    {...register("usuario", { required: true })}
                                />
                            </div>

                            {/* Rol */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Rol *</label>
                                <select
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all text-sm bg-white"
                                    {...register("rol")}
                                >
                                    <option value="Instructor">Instructor</option>
                                    <option value="Administrador">Administrador</option>
                                </select>
                            </div>

                            {/* Contraseña */}
                            <div className="relative">
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Contraseña *</label>
                                <div className="relative">
                                    <input
                                        type="password"
                                        placeholder="Mínimo 6 caracteres"
                                        className={`w-full border rounded-lg pl-3 pr-10 py-2.5 outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all text-sm ${errors.password ? 'border-red-500' : 'border-gray-200'}`}
                                        {...register("password", { required: true, minLength: 6 })}
                                    />
                                    <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                                        <Eye size={18} />
                                    </button>
                                </div>
                            </div>

                            {/* Confirmar Contraseña */}
                            <div className="relative">
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Confirmar Contraseña *</label>
                                <div className="relative">
                                    <input
                                        type="password"
                                        placeholder="Repita la contraseña"
                                        className={`w-full border rounded-lg pl-3 pr-10 py-2.5 outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all text-sm ${errors.confirmPassword ? 'border-red-500' : 'border-gray-200'}`}
                                        {...register("confirmPassword", { required: true })}
                                    />
                                    <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                                        <Eye size={18} />
                                    </button>
                                </div>
                            </div>

                            {/* Nombre Completo - Ocupa 2 columnas si quieres, o 1. Según la imagen parece ocupar toda la fila */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nombre Completo *</label>
                                <input
                                    type="text"
                                    placeholder="Ingrese nombre completo"
                                    className={`w-full border rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all text-sm ${errors.nombre ? 'border-red-500' : 'border-gray-200'}`}
                                    {...register("nombre", { required: true })}
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email *</label>
                                <input
                                    type="email"
                                    placeholder="correo@ejemplo.com"
                                    className={`w-full border rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all text-sm ${errors.email ? 'border-red-500' : 'border-gray-200'}`}
                                    {...register("email", { required: true })}
                                />
                            </div>

                            {/* Teléfono */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Teléfono *</label>
                                <input
                                    type="tel"
                                    placeholder="3001234567"
                                    className={`w-full border rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all text-sm ${errors.telefono ? 'border-red-500' : 'border-gray-200'}`}
                                    {...register("telefono", { required: true })}
                                />
                            </div>

                            {/* Tipo de Documento */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Tipo de Documento *</label>
                                <select
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all text-sm bg-white"
                                    {...register("tipoDocumento")}
                                >
                                    <option value="CC">Cédula de Ciudadanía</option>
                                    <option value="TI">Tarjeta de Identidad</option>
                                    <option value="CE">Cédula de Extranjería</option>
                                </select>
                            </div>

                            {/* Número de Documento */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Número de Documento *</label>
                                <input
                                    type="text"
                                    placeholder="Ingrese número"
                                    className={`w-full border rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all text-sm ${errors.numeroDocumento ? 'border-red-500' : 'border-gray-200'}`}
                                    {...register("numeroDocumento", { required: true })}
                                />
                            </div>
                        </div>

                    </form>
                </div>

                {/* Footer Actions */}
                <div className="p-5 px-6 border-t border-gray-100 flex justify-start gap-4 shrink-0 bg-gray-50/50">
                    <button
                        type="submit"
                        form="registro-form"
                        className="bg-[#1a9f49] hover:bg-[#15853c] text-white px-8 py-2.5 rounded-lg font-bold tracking-wide text-sm transition-colors shadow-sm"
                    >
                        REGISTRAR USUARIO
                    </button>
                    <button
                        type="button"
                        onClick={onClose}
                        className="bg-[#4a5568] hover:bg-[#2d3748] text-white px-8 py-2.5 rounded-lg font-bold tracking-wide text-sm transition-colors shadow-sm"
                    >
                        CANCELAR
                    </button>
                </div>

            </div>
        </div>
    );
}
