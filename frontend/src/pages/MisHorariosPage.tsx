import React, { useEffect, useState } from 'react';
import { Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { asignacionesInstructorService } from '../services/horarios.service';
import type { AsignacionInstructor } from '../types';
import { Spinner, EmptyState, Alert } from '../components/ui';

const DIAS_ORDER = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];
const DIA_LABEL: Record<string, string> = { lunes: 'Lun', martes: 'Mar', miercoles: 'Mié', jueves: 'Jue', viernes: 'Vie', sabado: 'Sáb' };

const MisHorariosPage: React.FC = () => {
    const { user } = useAuth();
    const [asignaciones, setAsignaciones] = useState<AsignacionInstructor[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetch = async () => {
            try {
                // Try fetching by instructor ID (we use personas endpoint to find instructor ID first)
                const res = await asignacionesInstructorService.getAll();
                setAsignaciones(res.data || []);
            } catch { setError('Error al cargar horarios. Verifica que api-horarios esté corriendo en puerto 3002.'); }
            finally { setLoading(false); }
        };
        fetch();
    }, [user]);

    const grouped = DIAS_ORDER.reduce((acc, dia) => {
        acc[dia] = asignaciones.filter((a) => a.dia?.toLowerCase() === dia);
        return acc;
    }, {} as Record<string, AsignacionInstructor[]>);

    const diaColor: Record<string, string> = {
        lunes: 'border-blue-300 bg-blue-50', martes: 'border-purple-300 bg-purple-50',
        miercoles: 'border-green-300 bg-green-50', jueves: 'border-orange-300 bg-orange-50',
        viernes: 'border-red-300 bg-red-50', sabado: 'border-gray-300 bg-gray-50',
    };

    return (
        <div className="space-y-5 animate-fade-in">
            <div className="flex items-center gap-3">
                <Calendar className="w-7 h-7 text-sena-green" />
                <h2 className="text-2xl font-bold text-gray-900">Mis Horarios</h2>
                <span className="text-sm text-gray-500">({asignaciones.length} asignaciones)</span>
            </div>

            {error && <Alert type="error" message={error} />}

            {loading ? <Spinner /> : asignaciones.length === 0 ? (
                <EmptyState message="No tienes horarios asignados" icon={<Calendar className="w-10 h-10" />} />
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {DIAS_ORDER.map((dia) => (
                        <div key={dia} className={`rounded-xl border-2 p-3 ${diaColor[dia]}`}>
                            <p className="font-bold text-center text-sm text-gray-700 mb-3 uppercase tracking-wide">
                                {DIA_LABEL[dia]}
                            </p>
                            {grouped[dia].length === 0 ? (
                                <p className="text-xs text-center text-gray-400 py-4">Sin clases</p>
                            ) : grouped[dia].map((a, i) => (
                                <div key={i} className="bg-white rounded-lg p-2.5 mb-2 shadow-sm">
                                    <p className="text-xs font-semibold text-gray-800 font-mono">{a.hora_inicio} – {a.hora_fin || '?'}</p>
                                    {a.nombre_ambiente && <p className="text-xs text-gray-500 mt-0.5">📍 {a.nombre_ambiente}</p>}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            )}

            {/* List view */}
            {!loading && asignaciones.length > 0 && (
                <div className="card">
                    <h3 className="font-semibold text-gray-800 mb-4">Vista de lista</h3>
                    <div className="space-y-2">
                        {asignaciones.map((a, i) => (
                            <div key={i} className="flex items-center gap-4 py-2.5 border-b border-gray-50 last:border-0">
                                <span className="w-16 text-xs font-medium text-gray-600 capitalize">{a.dia}</span>
                                <span className="text-sm font-mono text-gray-800">{a.hora_inicio}</span>
                                <span className="text-gray-300">→</span>
                                <span className="text-sm font-mono text-gray-800">{a.hora_fin || '—'}</span>
                                {a.nombre_ambiente && <span className="text-sm text-gray-500 ml-auto">📍 {a.nombre_ambiente}</span>}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default MisHorariosPage;
