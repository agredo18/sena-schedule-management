import { apiPrincipal } from '../config/api';
import type { Programa } from '../types';

export const programasService = {
    async getAll() {
        const res = await apiPrincipal.get('/programas');
        return res.data;
    },
    async create(data: Partial<Programa>) {
        const res = await apiPrincipal.post('/programas', data);
        return res.data;
    },
    async update(id: number, data: Partial<Programa>) {
        const res = await apiPrincipal.put(`/programas/${id}`, data);
        return res.data;
    },
    async delete(id: number) {
        const res = await apiPrincipal.delete(`/programas/${id}`);
        return res.data;
    },
};

export const areasService = {
    async getAll() {
        const res = await apiPrincipal.get('/areas');
        return res.data;
    },
    async create(data: { nombre: string; descripcion?: string }) {
        const res = await apiPrincipal.post('/areas', data);
        return res.data;
    },
    async update(id: number, data: { nombre?: string; descripcion?: string }) {
        const res = await apiPrincipal.put(`/areas/${id}`, data);
        return res.data;
    },
    async delete(id: number) {
        const res = await apiPrincipal.delete(`/areas/${id}`);
        return res.data;
    },
};
