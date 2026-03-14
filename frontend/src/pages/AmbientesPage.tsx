import React, { useEffect, useState } from 'react';
import { Building2, Trash2, Plus, RefreshCw, Pencil } from 'lucide-react';
import { ambientesService } from '../services/ambientes.service';
import type { Ambiente } from '../types';
import { Button, Modal, Input, Select, Badge, Spinner, EmptyState, Alert } from '../components/ui';

const TIPO_OPTIONS = [
    { value: 'aula', label: 'Aula' }, { value: 'laboratorio', label: 'Laboratorio' },
    { value: 'taller', label: 'Taller' }, { value: 'auditorio', label: 'Auditorio' },
];
const ESTADO_OPTIONS = [{ value: 'activo', label: 'Activo' }, { value: 'inactivo', label: 'Inactivo' }, { value: 'mantenimiento', label: 'Mantenimiento' }];
const emptyForm = { nombre: '', tipo: 'aula', capacidad: '30', estado: 'activo', ubicacion: '' };

const AmbientesPage: React.FC = () => {
    const [ambientes, setAmbientes] = useState<Ambiente[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState<Ambiente | null>(null);
    const [form, setForm] = useState(emptyForm);
    const [saving, setSaving] = useState(false);

    const fetchAmbientes = async () => {
        setLoading(true);
        try { const res = await ambientesService.getAll(); setAmbientes(res.data || []); }
        catch { setError('Error al cargar ambientes'); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchAmbientes(); }, []);

    const openCreate = () => { setEditing(null); setForm(emptyForm); setModalOpen(true); };
    const openEdit = (a: Ambiente) => {
        setEditing(a);
        setForm({ nombre: a.nombre, tipo: a.tipo, capacidad: String(a.capacidad), estado: a.estado, ubicacion: a.ubicacion || '' });
        setModalOpen(true);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault(); setSaving(true);
        try {
            const payload = { ...form, capacidad: Number(form.capacidad) };
            if (editing) { await ambientesService.update(editing.id_ambiente, payload as any); setSuccess('Ambiente actualizado'); }
            else { await ambientesService.create(payload as any); setSuccess('Ambiente creado'); }
            setModalOpen(false); fetchAmbientes();
        } catch (err: any) { setError(err?.response?.data?.message || 'Error al guardar'); }
        finally { setSaving(false); setTimeout(() => { setSuccess(''); setError(''); }, 3000); }
    };

    const handleDelete = async (id: number, nombre: string) => {
        if (!confirm(`¿Eliminar "${nombre}"?`)) return;
        try { await ambientesService.delete(id); setSuccess('Ambiente eliminado'); fetchAmbientes(); }
        catch { setError('Error al eliminar'); }
        setTimeout(() => { setSuccess(''); setError(''); }, 3000);
    };

    const f = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        setForm({ ...form, [k]: e.target.value });

    const tipoIcon: Record<string, string> = { aula: '🏫', laboratorio: '🔬', taller: '🔧', auditorio: '🎭' };

    return (
        <div className="space-y-5 animate-fade-in">
            <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                    <Building2 className="w-7 h-7 text-sena-green" />
                    <h2 className="text-2xl font-bold text-gray-900">Ambientes</h2>
                    <span className="text-sm text-gray-500">({ambientes.length})</span>
                </div>
                <div className="flex gap-2">
                    <Button variant="secondary" size="sm" onClick={fetchAmbientes}><RefreshCw className="w-4 h-4" /></Button>
                    <Button size="sm" onClick={openCreate}><Plus className="w-4 h-4" />Nuevo</Button>
                </div>
            </div>

            {error && <Alert type="error" message={error} onClose={() => setError('')} />}
            {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {loading ? <div className="col-span-3"><Spinner /></div> :
                    ambientes.length === 0 ? <div className="col-span-3"><EmptyState message="No hay ambientes" icon={<Building2 className="w-10 h-10" />} /></div> :
                        ambientes.map((a) => (
                            <div key={a.id_ambiente} className="card hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex items-center gap-2">
                                        <span className="text-2xl">{tipoIcon[a.tipo] || '🏛️'}</span>
                                        <div>
                                            <p className="font-semibold text-gray-900">{a.nombre}</p>
                                            <p className="text-xs text-gray-500 capitalize">{a.tipo}</p>
                                        </div>
                                    </div>
                                    <Badge status={a.estado} />
                                </div>
                                <div className="text-sm text-gray-600 space-y-1 mb-4">
                                    <p>👥 Capacidad: <span className="font-medium">{a.capacidad} personas</span></p>
                                    {a.ubicacion && <p>📍 {a.ubicacion}</p>}
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => openEdit(a)} className="flex-1 flex items-center justify-center gap-1 py-1.5 text-xs text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-all"><Pencil className="w-3 h-3" /> Editar</button>
                                    <button onClick={() => handleDelete(a.id_ambiente, a.nombre)} className="flex-1 flex items-center justify-center gap-1 py-1.5 text-xs text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-all"><Trash2 className="w-3 h-3" /> Eliminar</button>
                                </div>
                            </div>
                        ))}
            </div>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar Ambiente' : 'Nuevo Ambiente'}>
                <form onSubmit={handleSave} className="space-y-4">
                    <Input label="Nombre" value={form.nombre} onChange={f('nombre')} required placeholder="Ej: Sala de Sistemas 01" />
                    <Select label="Tipo" value={form.tipo} onChange={f('tipo')} options={TIPO_OPTIONS} />
                    <Input label="Capacidad" type="number" value={form.capacidad} onChange={f('capacidad')} required min="1" />
                    <Input label="Ubicación" value={form.ubicacion} onChange={f('ubicacion')} placeholder="Ej: Bloque A, Piso 2" />
                    <Select label="Estado" value={form.estado} onChange={f('estado')} options={ESTADO_OPTIONS} />
                    <div className="flex gap-3 pt-2">
                        <Button type="button" variant="secondary" className="flex-1" onClick={() => setModalOpen(false)}>Cancelar</Button>
                        <Button type="submit" loading={saving} className="flex-1">{editing ? 'Actualizar' : 'Crear'}</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default AmbientesPage;
