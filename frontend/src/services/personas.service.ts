import { apiPrincipal } from '../config/api';
import type { Persona } from '../types';

export const personasService = {
    async getAll(params?: Record<string, string>) {
        const res = await apiPrincipal.get('/personas', { params });
        return res.data;
    },
    async getById(id: number) {
        const res = await apiPrincipal.get(`/personas/${id}`);
        return res.data;
    },
    async getByCargo(cargo: string) {
        const res = await apiPrincipal.get(`/personas/cargo/${cargo}`);
        return res.data;
    },
    async create(data: Partial<Persona>) {
        const res = await apiPrincipal.post('/personas', data);
        return res.data;
    },
    async update(id: number, data: Partial<Persona>) {
        const res = await apiPrincipal.put(`/personas/${id}`, data);
        return res.data;
    },
    async delete(id: number) {
        const res = await apiPrincipal.delete(`/personas/${id}`);
        return res.data;
    },
};
