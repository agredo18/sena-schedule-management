import React, { useEffect, useState } from 'react';
import { GraduationCap, Trash2, Plus, RefreshCw, Pencil } from 'lucide-react';
import { cursosService } from '../services/cursos.service';
import type { Curso } from '../types';
import { Button, Modal, Input, Select, Badge, Spinner, EmptyState, Alert } from '../components/ui';

const ESTADO_OPTIONS = [
    { value: 'en_formacion', label: 'En Formación' },
    { value: 'terminado', label: 'Terminado' },
    { value: 'cancelado', label: 'Cancelado' },
];
const JORNADA_OPTIONS = [
    { value: 'diurna', label: 'Diurna' },
    { value: 'nocturna', label: 'Nocturna' },
    { value: 'mixta', label: 'Mixta' },
];

const emptyForm = { codigo_ficha: '', estado: 'en_formacion', jornada: 'diurna', fecha_inicio: '', fecha_fin: '', id_programa: '' };

const CursosPage: React.FC = () => {
    const [cursos, setCursos] = useState<Curso[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState<Curso | null>(null);
    const [form, setForm] = useState(emptyForm);
    const [saving, setSaving] = useState(false);

    const fetchCursos = async () => {
        setLoading(true);
        try {
            const res = await cursosService.getAll();
            setCursos(res.data || []);
        } catch { setError('Error al cargar cursos'); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchCursos(); }, []);

    const openCreate = () => { setEditing(null); setForm(emptyForm); setModalOpen(true); };
    const openEdit = (c: Curso) => {
        setEditing(c);
        setForm({ codigo_ficha: c.codigo_ficha, estado: c.estado, jornada: c.jornada || 'diurna', fecha_inicio: c.fecha_inicio?.split('T')[0] || '', fecha_fin: c.fecha_fin?.split('T')[0] || '', id_programa: '' });
        setModalOpen(true);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault(); setSaving(true);
        try {
            if (editing) { await cursosService.update(editing.id_curso, form as any); setSuccess('Curso actualizado'); }
            else { await cursosService.create(form as any); setSuccess('Curso creado'); }
            setModalOpen(false); fetchCursos();
        } catch (err: any) { setError(err?.response?.data?.message || 'Error al guardar'); }
        finally { setSaving(false); setTimeout(() => { setSuccess(''); setError(''); }, 3000); }
    };

    const handleDelete = async (id: number, codigo: string) => {
        if (!confirm(`¿Eliminar curso "${codigo}"?`)) return;
        try { await cursosService.delete(id); setSuccess('Curso eliminado'); fetchCursos(); }
        catch { setError('Error al eliminar'); }
        setTimeout(() => { setSuccess(''); setError(''); }, 3000);
    };

    const f = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        setForm({ ...form, [k]: e.target.value });

    const badgeCurso = (estado: string) => {
        if (estado === 'en_formacion') return <span className="badge-active">En Formación</span>;
        if (estado === 'terminado') return <span className="badge-inactive">Terminado</span>;
        return <span className="badge-warning">{estado}</span>;
    };

    return (
        <div className="space-y-5 animate-fade-in">
            <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                    <GraduationCap className="w-7 h-7 text-sena-green" />
                    <h2 className="text-2xl font-bold text-gray-900">Cursos / Fichas</h2>
                    <span className="text-sm text-gray-500">({cursos.length})</span>
                </div>
                <div className="flex gap-2">
                    <Button variant="secondary" size="sm" onClick={fetchCursos}><RefreshCw className="w-4 h-4" /></Button>
                    <Button size="sm" onClick={openCreate}><Plus className="w-4 h-4" />Nuevo</Button>
                </div>
            </div>

            {error && <Alert type="error" message={error} onClose={() => setError('')} />}
            {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

            <div className="card p-0 overflow-x-auto">
                <table className="w-full min-w-[640px]">
                    <thead>
                        <tr className="border-b border-gray-100">
                            <th className="table-header">Código Ficha</th>
                            <th className="table-header">Programa</th>
                            <th className="table-header">Área</th>
                            <th className="table-header">Jornada</th>
                            <th className="table-header">Estado</th>
                            <th className="table-header">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={6}><Spinner /></td></tr>
                        ) : cursos.length === 0 ? (
                            <tr><td colSpan={6}><EmptyState message="No hay cursos" icon={<GraduationCap className="w-10 h-10" />} /></td></tr>
                        ) : cursos.map((c) => (
                            <tr key={c.id_curso} className="hover:bg-gray-50 transition-colors">
                                <td className="table-cell font-mono font-semibold text-sena-blue">{c.codigo_ficha}</td>
                                <td className="table-cell text-sm">{c.nombre_programa || '—'}</td>
                                <td className="table-cell text-sm text-gray-500">{c.nombre_area || '—'}</td>
                                <td className="table-cell capitalize">{c.jornada || '—'}</td>
                                <td className="table-cell">{badgeCurso(c.estado)}</td>
                                <td className="table-cell">
                                    <div className="flex gap-1">
                                        <button onClick={() => openEdit(c)} className="text-blue-400 hover:text-blue-600 hover:bg-blue-50 p-1.5 rounded-lg transition-all"><Pencil className="w-4 h-4" /></button>
                                        <button onClick={() => handleDelete(c.id_curso, c.codigo_ficha)} className="text-red-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-lg transition-all"><Trash2 className="w-4 h-4" /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar Curso' : 'Nuevo Curso'}>
                <form onSubmit={handleSave} className="space-y-4">
                    <Input label="Código de Ficha" value={form.codigo_ficha} onChange={f('codigo_ficha')} required placeholder="Ej: 2300123" />
                    <Select label="Estado" value={form.estado} onChange={f('estado')} options={ESTADO_OPTIONS} />
                    <Select label="Jornada" value={form.jornada} onChange={f('jornada')} options={JORNADA_OPTIONS} />
                    <Input label="Fecha de Inicio" type="date" value={form.fecha_inicio} onChange={f('fecha_inicio')} />
                    <Input label="Fecha de Fin" type="date" value={form.fecha_fin} onChange={f('fecha_fin')} />
                    <Input label="ID Programa" type="number" value={form.id_programa} onChange={f('id_programa')} placeholder="ID del programa de formación" />
                    <div className="flex gap-3 pt-2">
                        <Button type="button" variant="secondary" className="flex-1" onClick={() => setModalOpen(false)}>Cancelar</Button>
                        <Button type="submit" loading={saving} className="flex-1">{editing ? 'Actualizar' : 'Crear'}</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default CursosPage;
