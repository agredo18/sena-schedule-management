import React, { useEffect, useState } from 'react';
import { Users, Trash2, Plus, RefreshCw } from 'lucide-react';
import { usuariosService } from '../services/usuarios.service';
import type { Usuario } from '../types';
import { Button, Modal, Input, Badge, Spinner, EmptyState, Alert } from '../components/ui';

const UsuariosPage: React.FC = () => {
    const [usuarios, setUsuarios] = useState<Usuario[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [form, setForm] = useState({ username: '', password: '', id_persona: '', id_rol: '1' });
    const [saving, setSaving] = useState(false);

    const fetchUsuarios = async () => {
        setLoading(true);
        try {
            const res = await usuariosService.getAll();
            setUsuarios(res.data || res.usuarios || []);
        } catch {
            setError('Error al cargar usuarios');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchUsuarios(); }, []);

    const handleDelete = async (id: number, username: string) => {
        if (!confirm(`¿Eliminar al usuario "${username}"?`)) return;
        try {
            await usuariosService.delete(id);
            setSuccess('Usuario eliminado');
            fetchUsuarios();
        } catch {
            setError('Error al eliminar');
        }
        setTimeout(() => { setSuccess(''); setError(''); }, 3000);
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            await usuariosService.create({
                username: form.username,
                password: form.password,
                id_persona: Number(form.id_persona) as any,
                id_rol: Number(form.id_rol) as any,
            } as any);
            setSuccess('Usuario creado exitosamente');
            setModalOpen(false);
            setForm({ username: '', password: '', id_persona: '', id_rol: '1' });
            fetchUsuarios();
        } catch (err: any) {
            setError(err?.response?.data?.message || 'Error al crear usuario');
        } finally {
            setSaving(false);
            setTimeout(() => { setSuccess(''); setError(''); }, 3000);
        }
    };

    return (
        <div className="space-y-5 animate-fade-in">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Users className="w-7 h-7 text-sena-green" />
                    <h2 className="text-2xl font-bold text-gray-900">Usuarios</h2>
                    <span className="text-sm text-gray-500">({usuarios.length})</span>
                </div>
                <div className="flex gap-2">
                    <Button variant="secondary" size="sm" onClick={fetchUsuarios}><RefreshCw className="w-4 h-4" /></Button>
                    <Button size="sm" onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" />Nuevo</Button>
                </div>
            </div>

            {error && <Alert type="error" message={error} onClose={() => setError('')} />}
            {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

            <div className="card p-0 overflow-hidden">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-100">
                            <th className="table-header">ID</th>
                            <th className="table-header">Usuario</th>
                            <th className="table-header">Persona</th>
                            <th className="table-header">Rol</th>
                            <th className="table-header">Estado</th>
                            <th className="table-header">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={6}><Spinner /></td></tr>
                        ) : usuarios.length === 0 ? (
                            <tr><td colSpan={6}><EmptyState message="No hay usuarios" icon={<Users className="w-10 h-10" />} /></td></tr>
                        ) : usuarios.map((u) => (
                            <tr key={u.id_usuario} className="hover:bg-gray-50 transition-colors">
                                <td className="table-cell text-gray-400 text-xs">{u.id_usuario}</td>
                                <td className="table-cell font-medium">{u.username}</td>
                                <td className="table-cell">{u.nombre_persona || '—'}</td>
                                <td className="table-cell">{u.nombre_rol || '—'}</td>
                                <td className="table-cell"><Badge status={u.estado} /></td>
                                <td className="table-cell">
                                    <button
                                        onClick={() => handleDelete(u.id_usuario, u.username)}
                                        className="text-red-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-lg transition-all"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Nuevo Usuario">
                <form onSubmit={handleCreate} className="space-y-4">
                    <Input label="Nombre de usuario" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required />
                    <Input label="Contraseña" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                    <Input label="ID Persona" type="number" value={form.id_persona} onChange={(e) => setForm({ ...form, id_persona: e.target.value })} placeholder="ID de la persona asociada" />
                    <Input label="ID Rol" type="number" value={form.id_rol} onChange={(e) => setForm({ ...form, id_rol: e.target.value })} />
                    <div className="flex gap-3 pt-2">
                        <Button type="button" variant="secondary" className="flex-1" onClick={() => setModalOpen(false)}>Cancelar</Button>
                        <Button type="submit" loading={saving} className="flex-1">Crear Usuario</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default UsuariosPage;
