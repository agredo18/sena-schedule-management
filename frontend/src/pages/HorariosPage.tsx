import React, { useEffect, useState } from 'react';
import { Calendar, Trash2, Plus, RefreshCw, Pencil } from 'lucide-react';
import { horariosService } from '../services/horarios.service';
import type { Horario } from '../types';
import { Button, Modal, Input, Select, Badge, Spinner, EmptyState, Alert } from '../components/ui';

const DIAS = [
    { value: 'lunes', label: 'Lunes' }, { value: 'martes', label: 'Martes' },
    { value: 'miercoles', label: 'Miércoles' }, { value: 'jueves', label: 'Jueves' },
    { value: 'viernes', label: 'Viernes' }, { value: 'sabado', label: 'Sábado' },
];
const ESTADO_OPTIONS = [
    { value: 'activo', label: 'Activo' }, { value: 'inactivo', label: 'Inactivo' },
];

const emptyForm = { dia: 'lunes', hora_inicio: '07:00', hora_fin: '12:00', estado: 'activo', id_curso: '', id_ambiente: '' };

const HorariosPage: React.FC = () => {
    const [horarios, setHorarios] = useState<Horario[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState<Horario | null>(null);
    const [form, setForm] = useState(emptyForm);
    const [saving, setSaving] = useState(false);

    const fetchHorarios = async () => {
        setLoading(true);
        try { const res = await horariosService.getAll(); setHorarios(res.data || []); }
        catch { setError('Error al cargar horarios. Asegúrate que api-horarios esté corriendo en puerto 3002.'); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchHorarios(); }, []);

    const openCreate = () => { setEditing(null); setForm(emptyForm); setModalOpen(true); };
    const openEdit = (h: Horario) => {
        setEditing(h);
        setForm({ dia: h.dia, hora_inicio: h.hora_inicio, hora_fin: h.hora_fin, estado: h.estado, id_curso: String(h.id_curso), id_ambiente: String(h.id_ambiente) });
        setModalOpen(true);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault(); setSaving(true);
        try {
            const payload = { ...form, id_curso: Number(form.id_curso), id_ambiente: Number(form.id_ambiente) };
            if (editing) { await horariosService.update(editing.id_horario, payload as any); setSuccess('Horario actualizado'); }
            else { await horariosService.create(payload as any); setSuccess('Horario creado'); }
            setModalOpen(false); fetchHorarios();
        } catch (err: any) { setError(err?.response?.data?.message || 'Error al guardar'); }
        finally { setSaving(false); setTimeout(() => { setSuccess(''); setError(''); }, 3000); }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('¿Eliminar este horario?')) return;
        try { await horariosService.delete(id); setSuccess('Horario eliminado'); fetchHorarios(); }
        catch { setError('Error al eliminar'); }
        setTimeout(() => { setSuccess(''); setError(''); }, 3000);
    };

    const f = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        setForm({ ...form, [k]: e.target.value });

    const diaColor: Record<string, string> = {
        lunes: 'bg-blue-100 text-blue-700', martes: 'bg-purple-100 text-purple-700',
        miercoles: 'bg-green-100 text-green-700', jueves: 'bg-orange-100 text-orange-700',
        viernes: 'bg-red-100 text-red-700', sabado: 'bg-gray-100 text-gray-700',
    };

    return (
        <div className="space-y-5 animate-fade-in">
            <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                    <Calendar className="w-7 h-7 text-sena-green" />
                    <h2 className="text-2xl font-bold text-gray-900">Horarios</h2>
                    <span className="text-sm text-gray-500">({horarios.length})</span>
                </div>
                <div className="flex gap-2">
                    <Button variant="secondary" size="sm" onClick={fetchHorarios}><RefreshCw className="w-4 h-4" /></Button>
                    <Button size="sm" onClick={openCreate}><Plus className="w-4 h-4" />Nuevo</Button>
                </div>
            </div>

            {error && <Alert type="error" message={error} onClose={() => setError('')} />}
            {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

            <div className="card p-0 overflow-x-auto">
                <table className="w-full min-w-[700px]">
                    <thead>
                        <tr className="border-b border-gray-100">
                            <th className="table-header">Día</th>
                            <th className="table-header">Horario</th>
                            <th className="table-header">Curso / Ficha</th>
                            <th className="table-header">Ambiente</th>
                            <th className="table-header">Estado</th>
                            <th className="table-header">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={6}><Spinner /></td></tr>
                        ) : horarios.length === 0 ? (
                            <tr><td colSpan={6}><EmptyState message="No hay horarios registrados" icon={<Calendar className="w-10 h-10" />} /></td></tr>
                        ) : horarios.map((h) => (
                            <tr key={h.id_horario} className="hover:bg-gray-50 transition-colors">
                                <td className="table-cell">
                                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium capitalize ${diaColor[h.dia] || 'bg-gray-100 text-gray-700'}`}>{h.dia}</span>
                                </td>
                                <td className="table-cell font-mono text-sm">{h.hora_inicio} – {h.hora_fin}</td>
                                <td className="table-cell text-sm">{h.codigo_ficha || h.nombre_curso || `Curso #${h.id_curso}`}</td>
                                <td className="table-cell text-sm text-gray-500">{h.nombre_ambiente || `Amb. #${h.id_ambiente}`}</td>
                                <td className="table-cell"><Badge status={h.estado} /></td>
                                <td className="table-cell">
                                    <div className="flex gap-1">
                                        <button onClick={() => openEdit(h)} className="text-blue-400 hover:text-blue-600 hover:bg-blue-50 p-1.5 rounded-lg transition-all"><Pencil className="w-4 h-4" /></button>
                                        <button onClick={() => handleDelete(h.id_horario)} className="text-red-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-lg transition-all"><Trash2 className="w-4 h-4" /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar Horario' : 'Nuevo Horario'}>
                <form onSubmit={handleSave} className="space-y-4">
                    <Select label="Día" value={form.dia} onChange={f('dia')} options={DIAS} />
                    <div className="grid grid-cols-2 gap-4">
                        <Input label="Hora Inicio" type="time" value={form.hora_inicio} onChange={f('hora_inicio')} required />
                        <Input label="Hora Fin" type="time" value={form.hora_fin} onChange={f('hora_fin')} required />
                    </div>
                    <Input label="ID Curso" type="number" value={form.id_curso} onChange={f('id_curso')} required placeholder="ID del curso" />
                    <Input label="ID Ambiente" type="number" value={form.id_ambiente} onChange={f('id_ambiente')} required placeholder="ID del ambiente" />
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

export default HorariosPage;
