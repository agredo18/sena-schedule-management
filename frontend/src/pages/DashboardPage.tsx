import React, { useEffect, useState } from 'react';
import { Users, GraduationCap, Calendar, Building2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usuariosService } from '../services/usuarios.service';
import { cursosService } from '../services/cursos.service';
import { horariosService } from '../services/horarios.service';
import { ambientesService } from '../services/ambientes.service';
import { Spinner } from '../components/ui';

interface Stat { label: string; value: number | string; icon: React.ReactNode; color: string; }

const DashboardPage: React.FC = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState<Stat[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadStats = async () => {
            try {
                if (user?.role === 'admin') {
                    const [usuarios, cursos, horarios, ambientes] = await Promise.allSettled([
                        usuariosService.getAll(),
                        cursosService.getAll(),
                        horariosService.getAll(),
                        ambientesService.getAll(),
                    ]);
                    setStats([
                        {
                            label: 'Usuarios',
                            value: usuarios.status === 'fulfilled' ? (usuarios.value.data?.length ?? '—') : '—',
                            icon: <Users className="w-6 h-6" />,
                            color: 'bg-purple-100 text-purple-600',
                        },
                        {
                            label: 'Cursos',
                            value: cursos.status === 'fulfilled' ? (cursos.value.data?.length ?? '—') : '—',
                            icon: <GraduationCap className="w-6 h-6" />,
                            color: 'bg-blue-100 text-blue-600',
                        },
                        {
                            label: 'Horarios',
                            value: horarios.status === 'fulfilled' ? (horarios.value.data?.length ?? '—') : '—',
                            icon: <Calendar className="w-6 h-6" />,
                            color: 'bg-green-100 text-green-600',
                        },
                        {
                            label: 'Ambientes',
                            value: ambientes.status === 'fulfilled' ? (ambientes.value.data?.length ?? '—') : '—',
                            icon: <Building2 className="w-6 h-6" />,
                            color: 'bg-orange-100 text-orange-600',
                        },
                    ]);
                }
            } catch (_) { }
            setLoading(false);
        };
        loadStats();
    }, [user]);

    const greeting = () => {
        const h = new Date().getHours();
        if (h < 12) return '¡Buenos días';
        if (h < 18) return '¡Buenas tardes';
        return '¡Buenas noches';
    };

    const roleLabel = user?.role === 'admin' ? 'Administrador' : user?.role === 'instructor' ? 'Instructor' : 'Aprendiz';

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Welcome */}
            <div className="bg-gradient-to-r from-sena-green to-sena-green-dark rounded-2xl p-6 text-white">
                <h2 className="text-2xl font-bold mb-1">{greeting()}, {user?.name}! 👋</h2>
                <p className="text-white/80">Rol: <span className="font-semibold">{roleLabel}</span> · Centro de Formación Yamboro, Pitalito</p>
            </div>

            {/* Stats — admin only */}
            {user?.role === 'admin' && (
                <>
                    <h3 className="text-lg font-semibold text-gray-800">Resumen del sistema</h3>
                    {loading ? (
                        <Spinner />
                    ) : (
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            {stats.map((s) => (
                                <div key={s.label} className="card flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${s.color}`}>
                                        {s.icon}
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                                        <p className="text-sm text-gray-500">{s.label}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </>
            )}

            {/* Info cards by role */}
            {user?.role !== 'admin' && (
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="card text-center py-12">
                        <Calendar className="w-12 h-12 text-sena-green mx-auto mb-3" />
                        <h3 className="font-semibold text-gray-800 mb-1">
                            {user?.role === 'instructor' ? 'Mis Horarios' : 'Mi Horario'}
                        </h3>
                        <p className="text-sm text-gray-500">
                            {user?.role === 'instructor'
                                ? 'Consulta los horarios de tus cursos asignados'
                                : 'Consulta los horarios de tus clases'}
                        </p>
                    </div>
                </div>
            )}

            {/* Quick links for admin */}
            {user?.role === 'admin' && (
                <div className="card">
                    <h3 className="font-semibold text-gray-800 mb-4">Accesos rápidos</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {[
                            { label: 'Nuevo horario', path: '/horarios', emoji: '📅' },
                            { label: 'Gestionar cursos', path: '/cursos', emoji: '🎓' },
                            { label: 'Ver personas', path: '/personas', emoji: '👥' },
                            { label: 'Ambientes', path: '/ambientes', emoji: '🏫' },
                        ].map((q) => (
                            <a
                                key={q.label}
                                href={q.path}
                                className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-100 hover:border-sena-green hover:bg-sena-green-light transition-all text-center cursor-pointer"
                            >
                                <span className="text-2xl">{q.emoji}</span>
                                <span className="text-xs font-medium text-gray-700">{q.label}</span>
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default DashboardPage;
