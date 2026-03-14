import React, { useEffect, useState } from 'react';
import { Layers, Trash2, Plus, RefreshCw } from 'lucide-react';
import { programasService, areasService } from '../services/programas.service';
import type { Programa, Area } from '../types';
import { Button, Modal, Input, Badge, Spinner, EmptyState, Alert } from '../components/ui';

const ProgramasPage: React.FC = () => {
    const [tab, setTab] = useState<'programas' | 'areas'>('programas');
    const [programas, setProgramas] = useState<Programa[]>([]);
    const [areas, setAreas] = useState<Area[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [formP, setFormP] = useState({ nombre: '', codigo: '', nivel_formacion: '', id_area: '' });
    const [formA, setFormA] = useState({ nombre: '', descripcion: '' });
    const [saving, setSaving] = useState(false);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [p, a] = await Promise.allSettled([programasService.getAll(), areasService.getAll()]);
            if (p.status === 'fulfilled') setProgramas(p.value.data || []);
            if (a.status === 'fulfilled') setAreas(a.value.data || []);
        } catch { setError('Error al cargar datos'); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchData(); }, []);

    const handleCreatePrograma = async (e: React.FormEvent) => {
        e.preventDefault(); setSaving(true);
        try {
            await programasService.create({ ...formP, id_area: Number(formP.id_area) } as any);
            setSuccess('Programa creado'); setModalOpen(false);
            setFormP({ nombre: '', codigo: '', nivel_formacion: '', id_area: '' }); fetchData();
        } catch (err: any) { setError(err?.response?.data?.message || 'Error'); }
        finally { setSaving(false); setTimeout(() => { setSuccess(''); setError(''); }, 3000); }
    };

    const handleCreateArea = async (e: React.FormEvent) => {
        e.preventDefault(); setSaving(true);
        try {
            await areasService.create(formA);
            setSuccess('Área creada'); setModalOpen(false);
            setFormA({ nombre: '', descripcion: '' }); fetchData();
        } catch (err: any) { setError(err?.response?.data?.message || 'Error'); }
        finally { setSaving(false); setTimeout(() => { setSuccess(''); setError(''); }, 3000); }
    };

    const handleDeletePrograma = async (id: number) => {
        if (!confirm('¿Eliminar este programa?')) return;
        try { await programasService.delete(id); setSuccess('Eliminado'); fetchData(); }
        catch { setError('Error al eliminar'); }
        setTimeout(() => { setSuccess(''); setError(''); }, 3000);
    };

    const handleDeleteArea = async (id: number) => {
        if (!confirm('¿Eliminar esta área?')) return;
        try { await areasService.delete(id); setSuccess('Eliminado'); fetchData(); }
        catch { setError('Error al eliminar'); }
        setTimeout(() => { setSuccess(''); setError(''); }, 3000);
    };

    return (
        <div className="space-y-5 animate-fade-in">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Layers className="w-7 h-7 text-sena-green" />
                    <h2 className="text-2xl font-bold text-gray-900">Programas y Áreas</h2>
                </div>
                <div className="flex gap-2">
                    <Button variant="secondary" size="sm" onClick={fetchData}><RefreshCw className="w-4 h-4" /></Button>
                    <Button size="sm" onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" />Nuevo</Button>
                </div>
            </div>

            {error && <Alert type="error" message={error} onClose={() => setError('')} />}
            {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

            {/* Tabs */}
            <div className="flex border-b border-gray-200">
                {(['programas', 'areas'] as const).map((t) => (
                    <button key={t} onClick={() => setTab(t)} className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors capitalize ${tab === t ? 'border-sena-green text-sena-green' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                        {t === 'programas' ? `Programas (${programas.length})` : `Áreas (${areas.length})`}
                    </button>
                ))}
            </div>

            {loading ? <Spinner /> : tab === 'programas' ? (
                <div className="card p-0 overflow-x-auto">
                    <table className="w-full">
                        <thead><tr className="border-b border-gray-100">
                            <th className="table-header">Nombre</th>
                            <th className="table-header">Código</th>
                            <th className="table-header">Nivel</th>
                            <th className="table-header">Estado</th>
                            <th className="table-header">Acciones</th>
                        </tr></thead>
                        <tbody>
                            {programas.length === 0 ? <tr><td colSpan={5}><EmptyState message="No hay programas" /></td></tr> :
                                programas.map((p) => (
                                    <tr key={p.id_programa} className="hover:bg-gray-50">
                                        <td className="table-cell font-medium">{p.nombre}</td>
                                        <td className="table-cell font-mono text-xs text-sena-blue">{p.codigo || '—'}</td>
                                        <td className="table-cell text-sm">{p.nivel_formacion || '—'}</td>
                                        <td className="table-cell"><Badge status={p.estado} /></td>
                                        <td className="table-cell"><button onClick={() => handleDeletePrograma(p.id_programa)} className="text-red-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 transition-all"><Trash2 className="w-4 h-4" /></button></td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {areas.length === 0 ? <EmptyState message="No hay áreas" /> :
                        areas.map((a) => (
                            <div key={a.id_area} className="card flex items-start justify-between">
                                <div>
                                    <p className="font-semibold text-gray-900">🏷️ {a.nombre}</p>
                                    {a.descripcion && <p className="text-sm text-gray-500 mt-1">{a.descripcion}</p>}
                                </div>
                                <button onClick={() => handleDeleteArea(a.id_area)} className="text-red-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 transition-all flex-shrink-0"><Trash2 className="w-4 h-4" /></button>
                            </div>
                        ))}
                </div>
            )}

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Crear nuevo" size="lg">
                <div className="flex border-b mb-4">
                    {(['programas', 'areas'] as const).map((t) => (
                        <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px capitalize ${tab === t ? 'border-sena-green text-sena-green' : 'border-transparent text-gray-500'}`}>{t}</button>
                    ))}
                </div>
                {tab === 'programas' ? (
                    <form onSubmit={handleCreatePrograma} className="space-y-4">
                        <Input label="Nombre del Programa" value={formP.nombre} onChange={(e) => setFormP({ ...formP, nombre: e.target.value })} required />
                        <Input label="Código" value={formP.codigo} onChange={(e) => setFormP({ ...formP, codigo: e.target.value })} />
                        <Input label="Nivel de Formación" value={formP.nivel_formacion} onChange={(e) => setFormP({ ...formP, nivel_formacion: e.target.value })} placeholder="Técnico, Tecnólogo, Especialización..." />
                        <Input label="ID Área" type="number" value={formP.id_area} onChange={(e) => setFormP({ ...formP, id_area: e.target.value })} />
                        <div className="flex gap-3 pt-2">
                            <Button type="button" variant="secondary" className="flex-1" onClick={() => setModalOpen(false)}>Cancelar</Button>
                            <Button type="submit" loading={saving} className="flex-1">Crear Programa</Button>
                        </div>
                    </form>
                ) : (
                    <form onSubmit={handleCreateArea} className="space-y-4">
                        <Input label="Nombre del Área" value={formA.nombre} onChange={(e) => setFormA({ ...formA, nombre: e.target.value })} required />
                        <Input label="Descripción" value={formA.descripcion} onChange={(e) => setFormA({ ...formA, descripcion: e.target.value })} />
                        <div className="flex gap-3 pt-2">
                            <Button type="button" variant="secondary" className="flex-1" onClick={() => setModalOpen(false)}>Cancelar</Button>
                            <Button type="submit" loading={saving} className="flex-1">Crear Área</Button>
                        </div>
                    </form>
                )}
            </Modal>
        </div>
    );
};

export default ProgramasPage;
