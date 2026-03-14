import React, { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { asignacionesAprendizService } from '../services/horarios.service';
import type { AsignacionAprendiz } from '../types';
import { Spinner, EmptyState, Alert } from '../components/ui';

const DIAS_ORDER = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];
const DIA_COLOR: Record<string, string> = {
    lunes: 'bg-blue-500', martes: 'bg-purple-500', miercoles: 'bg-green-500',
    jueves: 'bg-orange-500', viernes: 'bg-red-500', sabado: 'bg-gray-500',
};
const DIA_LABEL: Record<string, string> = { lunes: 'Lunes', martes: 'Martes', miercoles: 'Miércoles', jueves: 'Jueves', viernes: 'Viernes', sabado: 'Sábado' };

const MiHorarioPage: React.FC = () => {
    const [asignaciones, setAsignaciones] = useState<AsignacionAprendiz[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        asignacionesAprendizService.getAll()
            .then((res) => setAsignaciones(res.data || []))
            .catch(() => setError('Error al cargar tu horario.'))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="space-y-5 animate-fade-in">
            <div className="flex items-center gap-3">
                <BookOpen className="w-7 h-7 text-sena-green" />
                <h2 className="text-2xl font-bold text-gray-900">Mi Horario</h2>
            </div>

            {error && <Alert type="error" message={error} />}
            {loading ? <Spinner /> : asignaciones.length === 0 ? (
                <EmptyState message="No tienes clases asignadas" icon={<BookOpen className="w-10 h-10" />} />
            ) : (
                <div className="space-y-3">
                    {DIAS_ORDER.filter((d) => asignaciones.some((a) => a.dia?.toLowerCase() === d)).map((dia) => {
                        const clases = asignaciones.filter((a) => a.dia?.toLowerCase() === dia);
                        return (
                            <div key={dia} className="card p-0 overflow-hidden">
                                <div className={`${DIA_COLOR[dia]} text-white px-4 py-2 flex items-center gap-2`}>
                                    <span className="font-semibold text-sm">{DIA_LABEL[dia]}</span>
                                    <span className="text-white/70 text-xs">({clases.length} clase{clases.length !== 1 ? 's' : ''})</span>
                                </div>
                                <div className="divide-y divide-gray-50">
                                    {clases.map((c, i) => (
                                        <div key={i} className="flex items-center gap-6 px-4 py-3 hover:bg-gray-50 transition-colors">
                                            <div className="flex items-center gap-1 text-sm font-mono text-gray-700 w-32 flex-shrink-0">
                                                <span>{c.hora_inicio}</span>
                                            </div>
                                            {c.nombre_ambiente && (
                                                <div className="flex items-center gap-1.5 text-sm text-gray-600">
                                                    <span className="text-base">📍</span>
                                                    <span>{c.nombre_ambiente}</span>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default MiHorarioPage;
