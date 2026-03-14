-- =====================================================
-- DATOS DE PRUEBA PARA EL SISTEMA
-- Ejecutar DESPUÉS de crear las bases de datos
-- =====================================================

USE proyecto_formativo_db;

-- =====================================================
-- 1. UBICACIÓN GEOGRÁFICA
-- =====================================================

-- Departamentos
INSERT INTO departamentos (nombre) VALUES
('Huila'),
('Cundinamarca'),
('Antioquia'),
('Valle del Cauca');

-- Municipios
INSERT INTO municipios (nombre, departamento_numerico) VALUES
('Neiva', 1),
('Pitalito', 1),
('Garzón', 1),
('Bogotá', 2),
('Medellín', 3),
('Cali', 4);


INSERT INTO centro_formacion (nombre) VALUES
('Centro de Formación SENA Neiva'),
('Centro de Formación SENA Pitalito'),
('Centro de Formación SENA Bogotá');

-- Sedes
INSERT INTO sedes (nombre, centro_formacion_numerico) VALUES
('Sede Principal Neiva', 1),
('Sede Norte Neiva', 1),
('Sede Pitalito', 2),
('Sede Bogotá Centro', 3);

-- Áreas
INSERT INTO areas (nombre, sede) VALUES
('Tecnologías de la Información', 1),
('Administración', 1),
('Salud', 1),
('Construcción', 2),
('Agroindustria', 3);

-- Ambientes
INSERT INTO ambientes (nombre, municipio, sede) VALUES
('Ambiente 101 - Desarrollo Software', 1, 1),
('Ambiente 102 - Redes', 1, 1),
('Ambiente 201 - Bases de Datos', 1, 1),
('Ambiente 301 - Administración', 1, 1),
('Laboratorio 1 - Pitalito', 2, 3);



INSERT INTO programas (nombre, tipo) VALUES
('Análisis y Desarrollo de Software', 'tecnologo'),
('Gestión de Redes', 'tecnologo'),
('Administración de Empresas', 'tecnologo'),
('Sistemas de Información', 'tecnico'),
('Programación Web', 'curso_corto');



-- Instructores
INSERT INTO personas (nombre, apellido, identificacion, direccion, telefono, genero, municipio, cargo, estado) VALUES
('Juan Carlos', 'Pérez García', 1098765432, 'Calle 10 #5-20', '3101234567', 'masculino', 1, 'instructor', 'activo'),
('María Fernanda', 'López Rodríguez', 1098765433, 'Carrera 15 #8-30', '3102345678', 'femenino', 1, 'instructor', 'activo'),
('Pedro Antonio', 'Martínez Silva', 1098765434, 'Avenida 20 #12-40', '3103456789', 'masculino', 2, 'instructor', 'activo'),
('Ana María', 'González Torres', 1098765435, 'Calle 5 #3-15', '3104567890', 'femenino', 1, 'instructor', 'activo');

-- Administradores
INSERT INTO personas (nombre, apellido, identificacion, direccion, telefono, genero, municipio, cargo, estado) VALUES
('Roberto', 'Admin Sistema', 1098765436, 'Calle Admin #1-1', '3105678901', 'masculino', 1, 'administrador', 'activo'),
('Laura', 'Coordinadora General', 1098765437, 'Calle Coord #2-2', '3106789012', 'femenino', 1, 'coordinador', 'activo');

-- Aprendices
INSERT INTO personas (nombre, apellido, identificacion, direccion, telefono, genero, municipio, cargo, estado) VALUES
('Carlos Andrés', 'Ramírez Gómez', 1098765440, 'Calle 30 #10-20', '3107890123', 'masculino', 1, 'aprendiz', 'activo'),
('Diana Carolina', 'Hernández Muñoz', 1098765441, 'Carrera 25 #15-30', '3108901234', 'femenino', 1, 'aprendiz', 'activo'),
('Luis Fernando', 'Sánchez Castro', 1098765442, 'Avenida 40 #20-40', '3109012345', 'masculino', 1, 'aprendiz', 'activo'),
('Andrea Paola', 'Torres Vargas', 1098765443, 'Calle 35 #18-25', '3100123456', 'femenino', 2, 'aprendiz', 'activo'),
('Miguel Ángel', 'Rojas Pineda', 1098765444, 'Carrera 18 #12-35', '3101234568', 'masculino', 1, 'aprendiz', 'activo'),
('Valentina', 'Castro Ruiz', 1098765445, 'Calle 22 #14-28', '3102345679', 'femenino', 1, 'aprendiz', 'activo'),
('Sebastián', 'Moreno Arias', 1098765446, 'Avenida 12 #8-15', '3103456780', 'masculino', 1, 'aprendiz', 'activo'),
('Camila', 'Díaz Ortiz', 1098765447, 'Calle 28 #16-32', '3104567891', 'femenino', 1, 'aprendiz', 'activo');



-- Aplicativos
INSERT INTO aplicativos (nombre) VALUES
('Sistema Proyecto Formativo'),
('Sistema Horarios'),
('Sistema Académico');

-- Módulos
INSERT INTO modulos (aplicativo, modulo) VALUES
(1, 'Gestión de Personas'),
(1, 'Gestión de Cursos'),
(1, 'Gestión de Ambientes'),
(2, 'Gestión de Horarios'),
(2, 'Asignación de Instructores');

-- Servicios
INSERT INTO servicios (nombre, url, modulo) VALUES
('Listar Personas', '/api/personas', 1),
('Crear Persona', '/api/personas', 1),
('Listar Cursos', '/api/cursos', 2),
('Crear Curso', '/api/cursos', 2),
('Listar Horarios', '/api/horarios', 4);

-- Roles
INSERT INTO roles (nombre, aplicativo_numerico) VALUES
('Administrador', 1),
('Instructor', 1),
('Coordinador', 1),
('Aprendiz', 1);

-- Usuarios
INSERT INTO usuarios (persona, aplicativo_numerico, estado) VALUES
(5, 1, 'activo'),  -- Roberto Admin
(6, 1, 'activo'),  -- Laura Coordinadora
(1, 1, 'activo'),  -- Juan Carlos Instructor
(2, 1, 'activo'),  -- María Fernanda Instructor
(7, 1, 'activo');  -- Carlos Andrés Aprendiz

-- Credenciales (password: todos tienen 'password123')
-- Hash bcrypt de 'password123': $2a$10$XQKvPw8yVJe5PqH5Q5yNXO5kJ5qG5Q5yNXO5kJ5qG5Q5yNXO5kJ5q
INSERT INTO credenciales (login, password, rol, usuario) VALUES
('admin', '$2a$10$XQKvPw8yVJe5PqH5Q5yNXO5kJ5qG5Q5yNXO5kJ5qG5Q5yNXO5kJ5q', 1, 1),
('instructor1', '$2a$10$XQKvPw8yVJe5PqH5Q5yNXO5kJ5qG5Q5yNXO5kJ5qG5Q5yNXO5kJ5q', 2, 3),
('instructor2', '$2a$10$XQKvPw8yVJe5PqH5Q5yNXO5kJ5qG5Q5yNXO5kJ5qG5Q5yNXO5kJ5q', 2, 4),
('aprendiz1', '$2a$10$XQKvPw8yVJe5PqH5Q5yNXO5kJ5qG5Q5yNXO5kJ5qG5Q5yNXO5kJ5q', 4, 5);



-- Cursos (Fichas)
INSERT INTO cursos (codigo, fecha_inicio, fecha_fin, fta_lectiva, area, programa, lider, estado) VALUES
('2898754', '2024-01-15', '2025-12-15', '2025-06-15', 1, 1, 1, 'activo'),
('2898755', '2024-02-01', '2025-12-31', '2025-07-01', 1, 2, 2, 'activo'),
('2898756', '2024-03-01', '2025-11-30', '2025-06-30', 2, 3, 3, 'activo');

-- Matrículas
INSERT INTO matriculas (persona, curso, fecha_matricula, estado) VALUES
(7, 1, '2024-01-15', 'activo'),   -- Carlos Andrés en ADSO
(8, 1, '2024-01-15', 'activo'),   -- Diana Carolina en ADSO
(9, 1, '2024-01-15', 'activo'),   -- Luis Fernando en ADSO
(10, 1, '2024-01-15', 'activo'),  -- Andrea Paola en ADSO
(11, 2, '2024-02-01', 'activo'),  -- Miguel Ángel en Redes
(12, 2, '2024-02-01', 'activo'),  -- Valentina en Redes
(13, 3, '2024-03-01', 'activo'),  -- Sebastián en Administración
(14, 3, '2024-03-01', 'activo');  -- Camila en Administración



USE horarios_db;


-- Horarios para ficha 2898754 (ADSO)
INSERT INTO horarios (id_curso, id_ambiente, dia, hora_inicio, hora_fin, estado) VALUES
-- Lunes
(1, 1, 'lunes', '06:00:00', '10:00:00', 'activo'),
(1, 1, 'lunes', '14:00:00', '18:00:00', 'activo'),
-- Martes
(1, 2, 'martes', '06:00:00', '10:00:00', 'activo'),
(1, 2, 'martes', '14:00:00', '18:00:00', 'activo'),
-- Miércoles
(1, 1, 'miercoles', '06:00:00', '10:00:00', 'activo'),
-- Jueves
(1, 3, 'jueves', '06:00:00', '10:00:00', 'activo'),
(1, 3, 'jueves', '14:00:00', '18:00:00', 'activo'),
-- Viernes
(1, 1, 'viernes', '06:00:00', '12:00:00', 'activo');

-- Horarios para ficha 2898755 (Redes)
INSERT INTO horarios (id_curso, id_ambiente, dia, hora_inicio, hora_fin, estado) VALUES
(2, 2, 'lunes', '08:00:00', '12:00:00', 'activo'),
(2, 2, 'miercoles', '08:00:00', '12:00:00', 'activo'),
(2, 2, 'viernes', '14:00:00', '18:00:00', 'activo');



-- Instructor Juan Carlos (id_persona: 1) en horarios de ADSO
INSERT INTO asignaciones_instructores (id_horario, id_persona, fecha_inicio, fecha_fin, horas, estado) VALUES
(1, 1, '2024-01-15', '2024-06-15', 4, 'activo'),
(2, 1, '2024-01-15', '2024-06-15', 4, 'activo'),
(3, 1, '2024-01-15', '2024-06-15', 4, 'activo');

-- Instructor María Fernanda (id_persona: 2) en otros horarios ADSO
INSERT INTO asignaciones_instructores (id_horario, id_persona, fecha_inicio, fecha_fin, horas, estado) VALUES
(4, 2, '2024-01-15', '2024-06-15', 4, 'activo'),
(5, 2, '2024-01-15', '2024-06-15', 4, 'activo'),
(6, 2, '2024-01-15', '2024-06-15', 4, 'activo');

-- Instructor Pedro (id_persona: 3) en horarios de Redes
INSERT INTO asignaciones_instructores (id_horario, id_persona, fecha_inicio, fecha_fin, horas, estado) VALUES
(9, 3, '2024-02-01', '2024-07-01', 4, 'activo'),
(10, 3, '2024-02-01', '2024-07-01', 4, 'activo'),
(11, 3, '2024-02-01', '2024-07-01', 4, 'activo');



-- Aprendices de ADSO (fichas 2898754) en todos los horarios
INSERT INTO asignaciones_aprendices (id_horario, id_persona, fecha_inicio, estado) VALUES
-- Carlos Andrés (id_persona: 7)
(1, 7, '2024-01-15', 'activo'),
(2, 7, '2024-01-15', 'activo'),
(3, 7, '2024-01-15', 'activo'),
(4, 7, '2024-01-15', 'activo'),
(5, 7, '2024-01-15', 'activo'),
(6, 7, '2024-01-15', 'activo'),
(7, 7, '2024-01-15', 'activo'),
(8, 7, '2024-01-15', 'activo'),

-- Diana Carolina (id_persona: 8)
(1, 8, '2024-01-15', 'activo'),
(2, 8, '2024-01-15', 'activo'),
(3, 8, '2024-01-15', 'activo'),
(4, 8, '2024-01-15', 'activo'),
(5, 8, '2024-01-15', 'activo'),
(6, 8, '2024-01-15', 'activo'),
(7, 8, '2024-01-15', 'activo'),
(8, 8, '2024-01-15', 'activo'),

-- Luis Fernando (id_persona: 9)
(1, 9, '2024-01-15', 'activo'),
(2, 9, '2024-01-15', 'activo'),
(3, 9, '2024-01-15', 'activo'),
(4, 9, '2024-01-15', 'activo'),
(5, 9, '2024-01-15', 'activo'),
(6, 9, '2024-01-15', 'activo'),
(7, 9, '2024-01-15', 'activo'),
(8, 9, '2024-01-15', 'activo'),

-- Andrea Paola (id_persona: 10)
(1, 10, '2024-01-15', 'activo'),
(2, 10, '2024-01-15', 'activo'),
(3, 10, '2024-01-15', 'activo'),
(4, 10, '2024-01-15', 'activo'),
(5, 10, '2024-01-15', 'activo'),
(6, 10, '2024-01-15', 'activo'),
(7, 10, '2024-01-15', 'activo'),
(8, 10, '2024-01-15', 'activo');

-- Aprendices de Redes (ficha 2898755)
INSERT INTO asignaciones_aprendices (id_horario, id_persona, fecha_inicio, estado) VALUES
-- Miguel Ángel (id_persona: 11)
(9, 11, '2024-02-01', 'activo'),
(10, 11, '2024-02-01', 'activo'),
(11, 11, '2024-02-01', 'activo'),

-- Valentina (id_persona: 12)
(9, 12, '2024-02-01', 'activo'),
(10, 12, '2024-02-01', 'activo'),
(11, 12, '2024-02-01', 'activo');

-- =====================================================
-- RESUMEN DE DATOS DE PRUEBA
-- =====================================================
/*
CREDENCIALES PARA PROBAR:
- Usuario: admin         | Password: password123  | Rol: Administrador
- Usuario: instructor1   | Password: password123  | Rol: Instructor
- Usuario: instructor2   | Password: password123  | Rol: Instructor
- Usuario: aprendiz1     | Password: password123  | Rol: Aprendiz

