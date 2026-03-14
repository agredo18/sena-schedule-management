import { apiPrincipal } from '../config/api';
import type { Ambiente } from '../types';

export const ambientesService = {
    async getAll(params?: Record<string, string>) {
        const res = await apiPrincipal.get('/ambientes', { params });
        return res.data;
    },
    async getById(id: number) {
        const res = await apiPrincipal.get(`/ambientes/${id}`);
        return res.data;
    },
    async create(data: Partial<Ambiente>) {
        const res = await apiPrincipal.post('/ambientes', data);
        return res.data;
    },
    async update(id: number, data: Partial<Ambiente>) {
        const res = await apiPrincipal.put(`/ambientes/${id}`, data);
        return res.data;
    },
    async delete(id: number) {
        const res = await apiPrincipal.delete(`/ambientes/${id}`);
        return res.data;
    },
};
