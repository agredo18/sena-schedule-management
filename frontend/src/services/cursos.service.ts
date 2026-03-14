import { apiPrincipal } from '../config/api';
import type { Curso } from '../types';

export const cursosService = {
    async getAll(params?: Record<string, string>) {
        const res = await apiPrincipal.get('/cursos', { params });
        return res.data;
    },
    async getById(id: number) {
        const res = await apiPrincipal.get(`/cursos/${id}`);
        return res.data;
    },
    async getAprendices(id: number) {
        const res = await apiPrincipal.get(`/cursos/${id}/aprendices`);
        return res.data;
    },
    async create(data: Partial<Curso>) {
        const res = await apiPrincipal.post('/cursos', data);
        return res.data;
    },
    async update(id: number, data: Partial<Curso>) {
        const res = await apiPrincipal.put(`/cursos/${id}`, data);
        return res.data;
    },
    async delete(id: number) {
        const res = await apiPrincipal.delete(`/cursos/${id}`);
        return res.data;
    },
};
