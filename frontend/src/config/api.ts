import axios from 'axios';

export const API_PRINCIPAL = import.meta.env.VITE_API_PRINCIPAL_URL || 'http://localhost:3000';
export const API_HORARIOS = import.meta.env.VITE_API_HORARIOS_URL || 'http://localhost:3002';

// Axios instance para API Principal
export const apiPrincipal = axios.create({
    baseURL: `${API_PRINCIPAL}/api`,
    headers: { 'Content-Type': 'application/json' },
});

// Axios instance para API Horarios
export const apiHorarios = axios.create({
    baseURL: `${API_HORARIOS}/api`,
    headers: { 'Content-Type': 'application/json' },
});

// Interceptor para agregar el token JWT a cada request
const addAuthHeader = (config: any) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
};

apiPrincipal.interceptors.request.use(addAuthHeader);
apiHorarios.interceptors.request.use(addAuthHeader);

// Interceptor de respuesta para manejar 401
const handleUnauthorized = (error: any) => {
    if (error.response?.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('userData');
        window.location.href = '/login';
    }
    return Promise.reject(error);
};

apiPrincipal.interceptors.response.use((r) => r, handleUnauthorized);
apiHorarios.interceptors.response.use((r) => r, handleUnauthorized);
