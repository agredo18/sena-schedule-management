import { apiPrincipal } from '../config/api';
import type { Usuario } from '../types';

export const usuariosService = {
    async getAll() {
        const res = await apiPrincipal.get('/usuarios');
        return res.data;
    },
    async getById(id: number) {
        const res = await apiPrincipal.get(`/usuarios/${id}`);
        return res.data;
    },
    async create(data: Partial<Usuario> & { password?: string }) {
        const res = await apiPrincipal.post('/usuarios', data);
        return res.data;
    },
    async update(id: number, data: Partial<Usuario>) {
        const res = await apiPrincipal.put(`/usuarios/${id}`, data);
        return res.data;
    },
    async delete(id: number) {
        const res = await apiPrincipal.delete(`/usuarios/${id}`);
        return res.data;
    },
};

export const rolesService = {
    async getAll() {
        const res = await apiPrincipal.get('/roles');
        return res.data;
    },
};
