import React, { useEffect, useState } from 'react';
import { UserCheck, Trash2, Plus, RefreshCw, Pencil } from 'lucide-react';
import { personasService } from '../services/personas.service';
import type { Persona } from '../types';
import { Button, Modal, Input, Select, Badge, Spinner, EmptyState, Alert } from '../components/ui';

const CARGO_OPTIONS = [
    { value: 'instructor', label: 'Instructor' },
    { value: 'aprendiz', label: 'Aprendiz' },
    { value: 'administrativo', label: 'Administrativo' },
    { value: 'directivo', label: 'Directivo' },
];

const ESTADO_OPTIONS = [
    { value: 'activo', label: 'Activo' },
    { value: 'inactivo', label: 'Inactivo' },
];

const emptyForm = { nombre: '', apellido: '', cargo: 'instructor', email: '', telefono: '', estado: 'activo', numero_documento: '', tipo_documento: 'CC' };

const PersonasPage: React.FC = () => {
    const [personas, setPersonas] = useState<Persona[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState<Persona | null>(null);
    const [form, setForm] = useState(emptyForm);
    const [saving, setSaving] = useState(false);
    const [filterCargo, setFilterCargo] = useState('');

    const fetchPersonas = async () => {
        setLoading(true);
        try {
            const params = filterCargo ? { cargo: filterCargo } : undefined;
            const res = await personasService.getAll(params);
            setPersonas(res.data || []);
        } catch { setError('Error al cargar personas'); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchPersonas(); }, [filterCargo]);

    const openCreate = () => { setEditing(null); setForm(emptyForm); setModalOpen(true); };
    const openEdit = (p: Persona) => {
        setEditing(p);
        setForm({ nombre: p.nombre, apellido: p.apellido, cargo: p.cargo, email: p.email, telefono: p.telefono || '', estado: p.estado, numero_documento: p.numero_documento || '', tipo_documento: p.tipo_documento || 'CC' });
        setModalOpen(true);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault(); setSaving(true);
        try {
            if (editing) {
                await personasService.update(editing.id_persona, form as any);
                setSuccess('Persona actualizada');
            } else {
                await personasService.create(form as any);
                setSuccess('Persona creada');
            }
            setModalOpen(false); fetchPersonas();
        } catch (err: any) { setError(err?.response?.data?.message || 'Error al guardar'); }
        finally { setSaving(false); setTimeout(() => { setSuccess(''); setError(''); }, 3000); }
    };

    const handleDelete = async (id: number, nombre: string) => {
        if (!confirm(`¿Eliminar a "${nombre}"?`)) return;
        try { await personasService.delete(id); setSuccess('Persona eliminada'); fetchPersonas(); }
        catch { setError('Error al eliminar'); }
        setTimeout(() => { setSuccess(''); setError(''); }, 3000);
    };

    const f = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        setForm({ ...form, [k]: e.target.value });

    return (
        <div className="space-y-5 animate-fade-in">
            <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                    <UserCheck className="w-7 h-7 text-sena-green" />
                    <h2 className="text-2xl font-bold text-gray-900">Personas</h2>
                    <span className="text-sm text-gray-500">({personas.length})</span>
                </div>
                <div className="flex gap-2 flex-wrap">
                    <select className="input-field w-40" value={filterCargo} onChange={(e) => setFilterCargo(e.target.value)}>
                        <option value="">Todos los cargos</option>
                        {CARGO_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                    <Button variant="secondary" size="sm" onClick={fetchPersonas}><RefreshCw className="w-4 h-4" /></Button>
                    <Button size="sm" onClick={openCreate}><Plus className="w-4 h-4" />Nueva</Button>
                </div>
            </div>

            {error && <Alert type="error" message={error} onClose={() => setError('')} />}
            {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

            <div className="card p-0 overflow-x-auto">
                <table className="w-full min-w-[640px]">
                    <thead>
                        <tr className="border-b border-gray-100">
                            <th className="table-header">Nombre</th>
                            <th className="table-header">Cargo</th>
                            <th className="table-header">Email</th>
                            <th className="table-header">Documento</th>
                            <th className="table-header">Estado</th>
                            <th className="table-header">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={6}><Spinner /></td></tr>
                        ) : personas.length === 0 ? (
                            <tr><td colSpan={6}><EmptyState message="No hay personas registradas" icon={<UserCheck className="w-10 h-10" />} /></td></tr>
                        ) : personas.map((p) => (
                            <tr key={p.id_persona} className="hover:bg-gray-50 transition-colors">
                                <td className="table-cell font-medium">{p.nombre} {p.apellido}</td>
                                <td className="table-cell capitalize">{p.cargo}</td>
                                <td className="table-cell text-xs text-gray-500">{p.email}</td>
                                <td className="table-cell text-xs">{p.tipo_documento} {p.numero_documento}</td>
                                <td className="table-cell"><Badge status={p.estado} /></td>
                                <td className="table-cell">
                                    <div className="flex gap-1">
                                        <button onClick={() => openEdit(p)} className="text-blue-400 hover:text-blue-600 hover:bg-blue-50 p-1.5 rounded-lg transition-all"><Pencil className="w-4 h-4" /></button>
                                        <button onClick={() => handleDelete(p.id_persona, `${p.nombre} ${p.apellido}`)} className="text-red-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-lg transition-all"><Trash2 className="w-4 h-4" /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar Persona' : 'Nueva Persona'} size="lg">
                <form onSubmit={handleSave} className="grid grid-cols-2 gap-4">
                    <Input label="Nombre" value={form.nombre} onChange={f('nombre')} required />
                    <Input label="Apellido" value={form.apellido} onChange={f('apellido')} required />
                    <Select label="Cargo" value={form.cargo} onChange={f('cargo')} options={CARGO_OPTIONS} />
                    <Select label="Estado" value={form.estado} onChange={f('estado')} options={ESTADO_OPTIONS} />
                    <Input label="Email" type="email" value={form.email} onChange={f('email')} required />
                    <Input label="Teléfono" value={form.telefono} onChange={f('telefono')} />
                    <Input label="Tipo Documento" value={form.tipo_documento} onChange={f('tipo_documento')} placeholder="CC, TI, CE..." />
                    <Input label="Número Documento" value={form.numero_documento} onChange={f('numero_documento')} />
                    <div className="col-span-2 flex gap-3 pt-2">
                        <Button type="button" variant="secondary" className="flex-1" onClick={() => setModalOpen(false)}>Cancelar</Button>
                        <Button type="submit" loading={saving} className="flex-1">{editing ? 'Actualizar' : 'Crear'}</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default PersonasPage;
