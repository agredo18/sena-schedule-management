import { apiHorarios } from '../config/api';
import type { Horario, AsignacionInstructor, AsignacionAprendiz } from '../types';

export const horariosService = {
    async getAll(params?: Record<string, string>) {
        const res = await apiHorarios.get('/horarios', { params });
        return res.data;
    },
    async getById(id: number) {
        const res = await apiHorarios.get(`/horarios/${id}`);
        return res.data;
    },
    async getByCurso(idCurso: number) {
        const res = await apiHorarios.get(`/horarios/curso/${idCurso}`);
        return res.data;
    },
    async create(data: Partial<Horario>) {
        const res = await apiHorarios.post('/horarios', data);
        return res.data;
    },
    async update(id: number, data: Partial<Horario>) {
        const res = await apiHorarios.put(`/horarios/${id}`, data);
        return res.data;
    },
    async delete(id: number) {
        const res = await apiHorarios.delete(`/horarios/${id}`);
        return res.data;
    },
};

export const asignacionesInstructorService = {
    async getAll(params?: Record<string, string>) {
        const res = await apiHorarios.get('/asignaciones-instructores', { params });
        return res.data;
    },
    async getByInstructor(idInstructor: number) {
        const res = await apiHorarios.get(`/asignaciones-instructores/instructor/${idInstructor}`);
        return res.data;
    },
    async create(data: Partial<AsignacionInstructor>) {
        const res = await apiHorarios.post('/asignaciones-instructores', data);
        return res.data;
    },
    async delete(id: number) {
        const res = await apiHorarios.delete(`/asignaciones-instructores/${id}`);
        return res.data;
    },
};

export const asignacionesAprendizService = {
    async getAll(params?: Record<string, string>) {
        const res = await apiHorarios.get('/asignaciones-aprendices', { params });
        return res.data;
    },
    async getByAprendiz(idAprendiz: number) {
        const res = await apiHorarios.get(`/asignaciones-aprendices/aprendiz/${idAprendiz}`);
        return res.data;
    },
    async create(data: Partial<AsignacionAprendiz>) {
        const res = await apiHorarios.post('/asignaciones-aprendices', data);
        return res.data;
    },
    async delete(id: number) {
        const res = await apiHorarios.delete(`/asignaciones-aprendices/${id}`);
        return res.data;
    },
};
