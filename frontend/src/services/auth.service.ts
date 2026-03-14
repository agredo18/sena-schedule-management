import { apiPrincipal } from '../config/api';
import type { AuthUser } from '../types';

interface LoginResponse {
    success: boolean;
    token?: string;
    user?: AuthUser;
    message?: string;
}

export const authService = {
    async login(username: string, password: string): Promise<LoginResponse> {
        const res = await apiPrincipal.post('/auth/login', { login: username, password });
        const { success, data, message } = res.data;

        if (success && data && data.usuario) {
            const u = data.usuario;
            // Normalizar rol del backend a 'admin' | 'instructor' | 'aprendiz'
            let role: 'admin' | 'instructor' | 'aprendiz' = 'aprendiz';
            const backendRole = (u.rol || u.rol_nombre || '').toLowerCase();
            if (backendRole.includes('admin') || backendRole.includes('coordinador')) role = 'admin';
            else if (backendRole.includes('instructor')) role = 'instructor';

            return {
                success: true,
                token: data.token,
                message: message,
                user: {
                    id: u.id || u.id_usuario || u.usuario,
                    username: u.login,
                    name: u.nombre || u.nombre_persona || u.login,
                    role: role,
                }
            };
        }
        return res.data;
    },

    async getMe(): Promise<{ success: boolean; data?: AuthUser }> {
        const res = await apiPrincipal.get('/auth/me');
        const { success, data } = res.data;
        if (success && data && data.usuario) {
            const u = data.usuario;
            let role: 'admin' | 'instructor' | 'aprendiz' = 'aprendiz';
            const backendRole = (u.rol || u.rol_nombre || '').toLowerCase();
            if (backendRole.includes('admin') || backendRole.includes('coordinador')) role = 'admin';
            else if (backendRole.includes('instructor')) role = 'instructor';

            return {
                success: true,
                data: {
                    id: u.id || u.id_usuario || u.usuario,
                    username: u.login,
                    name: u.nombre || u.nombre_persona || u.login,
                    role: role,
                }
            };
        }
        return res.data;
    },

    async logout(): Promise<void> {
        try {
            await apiPrincipal.post('/auth/logout');
        } catch (_) {
            // ignore error on logout
        }
    },
};
