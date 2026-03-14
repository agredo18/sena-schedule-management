// Tipos base compartidos
export type UserRole = 'admin' | 'instructor' | 'aprendiz';

export interface AuthUser {
    id: number;
    username: string;
    name: string;
    role: UserRole;
    email?: string;
}

export interface ApiResponse<T> {
    success: boolean;
    message?: string;
    data?: T;
    token?: string;
}

// Entidades de API Principal
export interface Persona {
    id_persona: number;
    nombre: string;
    apellido: string;
    cargo: string;
    email: string;
    telefono?: string;
    estado: string;
    numero_documento?: string;
    tipo_documento?: string;
}

export interface Curso {
    id_curso: number;
    codigo_ficha: string;
    nombre_programa?: string;
    nombre_area?: string;
    estado: string;
    fecha_inicio?: string;
    fecha_fin?: string;
    jornada?: string;
}

export interface Ambiente {
    id_ambiente: number;
    nombre: string;
    tipo: string;
    capacidad: number;
    estado: string;
    ubicacion?: string;
}

export interface Programa {
    id_programa: number;
    nombre: string;
    codigo?: string;
    estado: string;
    nombre_area?: string;
    nivel_formacion?: string;
}

export interface Area {
    id_area: number;
    nombre: string;
    descripcion?: string;
}

export interface Usuario {
    id_usuario: number;
    username: string;
    nombre_persona?: string;
    email?: string;
    estado: string;
    nombre_rol?: string;
    id_rol?: number;
}

export interface Rol {
    id_rol: number;
    nombre: string;
}

// Entidades de API Horarios
export interface Horario {
    id_horario: number;
    dia: string;
    hora_inicio: string;
    hora_fin: string;
    estado: string;
    nombre_curso?: string;
    codigo_ficha?: string;
    nombre_ambiente?: string;
    id_curso: number;
    id_ambiente: number;
}

export interface AsignacionInstructor {
    id_asignacion: number;
    nombre_instructor?: string;
    dia?: string;
    hora_inicio?: string;
    hora_fin?: string;
    nombre_ambiente?: string;
    estado: string;
    id_horario: number;
    id_persona: number;
}

export interface AsignacionAprendiz {
    id_asignacion: number;
    nombre_aprendiz?: string;
    dia?: string;
    hora_inicio?: string;
    nombre_ambiente?: string;
    estado: string;
    id_horario: number;
    id_persona: number;
}
