-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 24-02-2026 a las 00:33:33
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `proyecto_formativo_db`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `accesos`
--

CREATE TABLE `accesos` (
  `id_acceso` int(11) NOT NULL,
  `token` varchar(200) NOT NULL,
  `usuario` int(11) NOT NULL,
  `fecha_creacion` timestamp NOT NULL DEFAULT current_timestamp(),
  `fecha_salida` datetime DEFAULT NULL,
  `estado` enum('activo','inactivo','expirado') DEFAULT 'activo'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `accesos`
--

INSERT INTO `accesos` (`id_acceso`, `token`, `usuario`, `fecha_creacion`, `fecha_salida`, `estado`) VALUES
(6, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZF9jcmVkZW5jaWFsIjoxLCJpZF91c3VhcmlvIjoxLCJpZF9wZXJzb25hIjo1LCJsb2dpbiI6ImFkbWluIiwicm9sIjoiQWRtaW5pc3RyYWRvciIsIm5vbWJyZSI6IlJvYmVydG8iLCJhcGVsbGlkbyI6IkFkbWl', 1, '2026-02-10 15:16:34', NULL, 'activo'),
(7, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZF9jcmVkZW5jaWFsIjoxLCJpZF91c3VhcmlvIjoxLCJpZF9wZXJzb25hIjo1LCJsb2dpbiI6ImFkbWluIiwicm9sIjoiQWRtaW5pc3RyYWRvciIsIm5vbWJyZSI6IlJvYmVydG8iLCJhcGVsbGlkbyI6IkFkbWl', 1, '2026-02-10 15:27:52', NULL, 'activo');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `ambientes`
--

CREATE TABLE `ambientes` (
  `id_ambiente` int(11) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `municipio` int(11) NOT NULL,
  `sede` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `ambientes`
--

INSERT INTO `ambientes` (`id_ambiente`, `nombre`, `municipio`, `sede`, `created_at`, `updated_at`) VALUES
(1, 'Ambiente 101 - Desarrollo Software', 1, 1, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(2, 'Ambiente 102 - Redes', 1, 1, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(3, 'Ambiente 201 - Bases de Datos', 1, 1, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(4, 'Ambiente 301 - Administración', 1, 1, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(5, 'Laboratorio 1 - Pitalito', 2, 3, '2026-02-07 18:25:03', '2026-02-07 18:25:03');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `aplicativos`
--

CREATE TABLE `aplicativos` (
  `id_aplicativo` int(11) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `aplicativos`
--

INSERT INTO `aplicativos` (`id_aplicativo`, `nombre`, `created_at`, `updated_at`) VALUES
(1, 'Sistema Proyecto Formativo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(2, 'Sistema Horarios', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(3, 'Sistema Académico', '2026-02-07 18:25:03', '2026-02-07 18:25:03');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `areas`
--

CREATE TABLE `areas` (
  `id_area` int(11) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `sede` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `areas`
--

INSERT INTO `areas` (`id_area`, `nombre`, `sede`, `created_at`, `updated_at`) VALUES
(1, 'Tecnologías de la Información', 1, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(2, 'Administración', 1, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(3, 'Salud', 1, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(4, 'Construcción', 2, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(5, 'Agroindustria', 3, '2026-02-07 18:25:03', '2026-02-07 18:25:03');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `centro_formacion`
--

CREATE TABLE `centro_formacion` (
  `id_centro` int(11) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `centro_formacion`
--

INSERT INTO `centro_formacion` (`id_centro`, `nombre`, `created_at`, `updated_at`) VALUES
(1, 'Centro de Formación SENA Neiva', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(2, 'Centro de Formación SENA Pitalito', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(3, 'Centro de Formación SENA Bogotá', '2026-02-07 18:25:03', '2026-02-07 18:25:03');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `credenciales`
--

CREATE TABLE `credenciales` (
  `id_credencial` int(11) NOT NULL,
  `login` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `rol` int(11) NOT NULL,
  `usuario` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `credenciales`
--

INSERT INTO `credenciales` (`id_credencial`, `login`, `password`, `rol`, `usuario`, `created_at`, `updated_at`) VALUES
(1, 'admin', '$2a$10$NbMn87HwCineVuiG.YdJ3uyCq7FgC6XtlQa.WnPogwup5ey52VLnK', 1, 1, '2026-02-07 18:25:03', '2026-02-07 19:15:54'),
(2, 'coordinador', '$2a$10$XQKvPw8yVJe5PqH5Q5yNXO5kJ5qG5Q5yNXO5kJ5qG5Q5yNXO5kJ5q', 3, 2, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(3, 'instructor1', '$2a$10$XQKvPw8yVJe5PqH5Q5yNXO5kJ5qG5Q5yNXO5kJ5qG5Q5yNXO5kJ5q', 2, 3, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(4, 'instructor2', '$2a$10$XQKvPw8yVJe5PqH5Q5yNXO5kJ5qG5Q5yNXO5kJ5qG5Q5yNXO5kJ5q', 2, 4, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(5, 'aprendiz1', '$2a$10$XQKvPw8yVJe5PqH5Q5yNXO5kJ5qG5Q5yNXO5kJ5qG5Q5yNXO5kJ5q', 4, 5, '2026-02-07 18:25:03', '2026-02-07 18:25:03');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cursos`
--

CREATE TABLE `cursos` (
  `id_curso` int(11) NOT NULL,
  `codigo` varchar(20) NOT NULL,
  `fecha_inicio` date NOT NULL,
  `fecha_fin` date NOT NULL,
  `fta_lectiva` date DEFAULT NULL,
  `area` int(11) NOT NULL,
  `programa` int(11) NOT NULL,
  `lider` int(11) DEFAULT NULL,
  `estado` enum('activo','finalizado','cancelado') DEFAULT 'activo',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `cursos`
--

INSERT INTO `cursos` (`id_curso`, `codigo`, `fecha_inicio`, `fecha_fin`, `fta_lectiva`, `area`, `programa`, `lider`, `estado`, `created_at`, `updated_at`) VALUES
(1, '2898754', '2024-01-15', '2025-12-15', '2025-06-15', 1, 1, 1, 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(2, '2898755', '2024-02-01', '2025-12-31', '2025-07-01', 1, 2, 2, 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(3, '2898756', '2024-03-01', '2025-11-30', '2025-06-30', 2, 3, 3, 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `departamentos`
--

CREATE TABLE `departamentos` (
  `id_departamento` int(11) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `departamentos`
--

INSERT INTO `departamentos` (`id_departamento`, `nombre`, `created_at`, `updated_at`) VALUES
(1, 'Huila', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(2, 'Cundinamarca', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(3, 'Antioquia', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(4, 'Valle del Cauca', '2026-02-07 18:25:03', '2026-02-07 18:25:03');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `matriculas`
--

CREATE TABLE `matriculas` (
  `id_matricula` int(11) NOT NULL,
  `persona` int(11) NOT NULL,
  `curso` int(11) NOT NULL,
  `estado` enum('activo','retirado','graduado','cancelado') DEFAULT 'activo',
  `fecha_matricula` date NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `matriculas`
--

INSERT INTO `matriculas` (`id_matricula`, `persona`, `curso`, `estado`, `fecha_matricula`, `created_at`, `updated_at`) VALUES
(1, 7, 1, 'activo', '2024-01-15', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(2, 8, 1, 'activo', '2024-01-15', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(3, 9, 1, 'activo', '2024-01-15', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(4, 10, 1, 'activo', '2024-01-15', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(5, 11, 2, 'activo', '2024-02-01', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(6, 12, 2, 'activo', '2024-02-01', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(7, 13, 3, 'activo', '2024-03-01', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(8, 14, 3, 'activo', '2024-03-01', '2026-02-07 18:25:03', '2026-02-07 18:25:03');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `modulos`
--

CREATE TABLE `modulos` (
  `id_modulo` int(11) NOT NULL,
  `aplicativo` int(11) NOT NULL,
  `modulo` varchar(50) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `modulos`
--

INSERT INTO `modulos` (`id_modulo`, `aplicativo`, `modulo`, `created_at`, `updated_at`) VALUES
(1, 1, 'Gestión de Personas', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(2, 1, 'Gestión de Cursos', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(3, 1, 'Gestión de Ambientes', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(4, 2, 'Gestión de Horarios', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(5, 2, 'Asignación de Instructores', '2026-02-07 18:25:03', '2026-02-07 18:25:03');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `municipios`
--

CREATE TABLE `municipios` (
  `id_municipio` int(11) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `departamento_numerico` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `municipios`
--

INSERT INTO `municipios` (`id_municipio`, `nombre`, `departamento_numerico`, `created_at`, `updated_at`) VALUES
(1, 'Neiva', 1, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(2, 'Pitalito', 1, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(3, 'Garzón', 1, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(4, 'Bogotá', 2, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(5, 'Medellín', 3, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(6, 'Cali', 4, '2026-02-07 18:25:03', '2026-02-07 18:25:03');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `permisos`
--

CREATE TABLE `permisos` (
  `id_permiso` int(11) NOT NULL,
  `usuario` int(11) NOT NULL,
  `rol` int(11) NOT NULL,
  `servicio` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `personas`
--

CREATE TABLE `personas` (
  `id_persona` int(11) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `apellido` varchar(50) NOT NULL,
  `identificacion` bigint(20) NOT NULL,
  `direccion` varchar(50) DEFAULT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `genero` enum('masculino','femenino','otro') NOT NULL,
  `municipio` int(11) NOT NULL,
  `cargo` enum('instructor','administrador','aprendiz','coordinador') NOT NULL,
  `estado` enum('activo','inactivo') DEFAULT 'activo',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `personas`
--

INSERT INTO `personas` (`id_persona`, `nombre`, `apellido`, `identificacion`, `direccion`, `telefono`, `genero`, `municipio`, `cargo`, `estado`, `created_at`, `updated_at`) VALUES
(1, 'Juan Carlos', 'Pérez García', 1098765432, 'Calle 10 #5-20', '3101234567', 'masculino', 1, 'instructor', 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(2, 'María Fernanda', 'López Rodríguez', 1098765433, 'Carrera 15 #8-30', '3102345678', 'femenino', 1, 'instructor', 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(3, 'Pedro Antonio', 'Martínez Silva', 1098765434, 'Avenida 20 #12-40', '3103456789', 'masculino', 2, 'instructor', 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(4, 'Ana María', 'González Torres', 1098765435, 'Calle 5 #3-15', '3104567890', 'femenino', 1, 'instructor', 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(5, 'Roberto', 'Admin Sistema', 1098765436, 'Calle Admin #1-1', '3105678901', 'masculino', 1, 'administrador', 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(6, 'Laura', 'Coordinadora General', 1098765437, 'Calle Coord #2-2', '3106789012', 'femenino', 1, 'coordinador', 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(7, 'Carlos Andrés', 'Ramírez Gómez', 1098765440, 'Calle 30 #10-20', '3107890123', 'masculino', 1, 'aprendiz', 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(8, 'Diana Carolina', 'Hernández Muñoz', 1098765441, 'Carrera 25 #15-30', '3108901234', 'femenino', 1, 'aprendiz', 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(9, 'Luis Fernando', 'Sánchez Castro', 1098765442, 'Avenida 40 #20-40', '3109012345', 'masculino', 1, 'aprendiz', 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(10, 'Andrea Paola', 'Torres Vargas', 1098765443, 'Calle 35 #18-25', '3100123456', 'femenino', 2, 'aprendiz', 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(11, 'Miguel Ángel', 'Rojas Pineda', 1098765444, 'Carrera 18 #12-35', '3101234568', 'masculino', 1, 'aprendiz', 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(12, 'Valentina', 'Castro Ruiz', 1098765445, 'Calle 22 #14-28', '3102345679', 'femenino', 1, 'aprendiz', 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(13, 'Sebastián', 'Moreno Arias', 1098765446, 'Avenida 12 #8-15', '3103456780', 'masculino', 1, 'aprendiz', 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(14, 'Camila', 'Díaz Ortiz', 1098765447, 'Calle 28 #16-32', '3104567891', 'femenino', 1, 'aprendiz', 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(15, 'Luis', 'Cuellar', 1077843456, 'Calle 5', '3001234567', 'masculino', 1, 'aprendiz', 'activo', '2026-02-09 20:46:07', '2026-02-09 20:46:07');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `programas`
--

CREATE TABLE `programas` (
  `id_programa` int(11) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `tipo` enum('tecnologo','tecnico','especializacion','curso_corto') NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `programas`
--

INSERT INTO `programas` (`id_programa`, `nombre`, `tipo`, `created_at`, `updated_at`) VALUES
(1, 'Análisis y Desarrollo de Software', 'tecnologo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(2, 'Gestión de Redes', 'tecnologo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(3, 'Administración de Empresas', 'tecnologo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(4, 'Sistemas de Información', 'tecnico', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(5, 'Programación Web', 'curso_corto', '2026-02-07 18:25:03', '2026-02-07 18:25:03');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `roles`
--

CREATE TABLE `roles` (
  `id_rol` int(11) NOT NULL,
  `nombre` varchar(20) NOT NULL,
  `aplicativo_numerico` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `roles`
--

INSERT INTO `roles` (`id_rol`, `nombre`, `aplicativo_numerico`, `created_at`, `updated_at`) VALUES
(1, 'Administrador', 1, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(2, 'Instructor', 1, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(3, 'Coordinador', 1, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(4, 'Aprendiz', 1, '2026-02-07 18:25:03', '2026-02-07 18:25:03');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `sedes`
--

CREATE TABLE `sedes` (
  `id_sede` int(11) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `centro_formacion_numerico` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `sedes`
--

INSERT INTO `sedes` (`id_sede`, `nombre`, `centro_formacion_numerico`, `created_at`, `updated_at`) VALUES
(1, 'Sede Principal Neiva', 1, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(2, 'Sede Norte Neiva', 1, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(3, 'Sede Pitalito', 2, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(4, 'Sede Bogotá Centro', 3, '2026-02-07 18:25:03', '2026-02-07 18:25:03');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `servicios`
--

CREATE TABLE `servicios` (
  `id_servicio` int(11) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `url` varchar(100) NOT NULL,
  `modulo` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `servicios`
--

INSERT INTO `servicios` (`id_servicio`, `nombre`, `url`, `modulo`, `created_at`, `updated_at`) VALUES
(1, 'Listar Personas', '/api/personas', 1, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(2, 'Crear Persona', '/api/personas', 1, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(3, 'Listar Cursos', '/api/cursos', 2, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(4, 'Crear Curso', '/api/cursos', 2, '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(5, 'Listar Horarios', '/api/horarios', 4, '2026-02-07 18:25:03', '2026-02-07 18:25:03');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id_usuario` int(11) NOT NULL,
  `persona` int(11) NOT NULL,
  `aplicativo_numerico` int(11) NOT NULL,
  `estado` enum('activo','inactivo') DEFAULT 'activo',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id_usuario`, `persona`, `aplicativo_numerico`, `estado`, `created_at`, `updated_at`) VALUES
(1, 5, 1, 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(2, 6, 1, 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(3, 1, 1, 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(4, 2, 1, 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03'),
(5, 7, 1, 'activo', '2026-02-07 18:25:03', '2026-02-07 18:25:03');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `accesos`
--
ALTER TABLE `accesos`
  ADD PRIMARY KEY (`id_acceso`),
  ADD KEY `idx_accesos_usuario` (`usuario`),
  ADD KEY `idx_accesos_token` (`token`);

--
-- Indices de la tabla `ambientes`
--
ALTER TABLE `ambientes`
  ADD PRIMARY KEY (`id_ambiente`),
  ADD KEY `municipio` (`municipio`),
  ADD KEY `sede` (`sede`);

--
-- Indices de la tabla `aplicativos`
--
ALTER TABLE `aplicativos`
  ADD PRIMARY KEY (`id_aplicativo`),
  ADD UNIQUE KEY `nombre` (`nombre`);

--
-- Indices de la tabla `areas`
--
ALTER TABLE `areas`
  ADD PRIMARY KEY (`id_area`),
  ADD KEY `sede` (`sede`);

--
-- Indices de la tabla `centro_formacion`
--
ALTER TABLE `centro_formacion`
  ADD PRIMARY KEY (`id_centro`);

--
-- Indices de la tabla `credenciales`
--
ALTER TABLE `credenciales`
  ADD PRIMARY KEY (`id_credencial`),
  ADD UNIQUE KEY `login` (`login`),
  ADD KEY `rol` (`rol`),
  ADD KEY `usuario` (`usuario`),
  ADD KEY `idx_credenciales_login` (`login`);

--
-- Indices de la tabla `cursos`
--
ALTER TABLE `cursos`
  ADD PRIMARY KEY (`id_curso`),
  ADD UNIQUE KEY `codigo` (`codigo`),
  ADD KEY `area` (`area`),
  ADD KEY `lider` (`lider`),
  ADD KEY `idx_cursos_codigo` (`codigo`),
  ADD KEY `idx_cursos_programa` (`programa`);

--
-- Indices de la tabla `departamentos`
--
ALTER TABLE `departamentos`
  ADD PRIMARY KEY (`id_departamento`);

--
-- Indices de la tabla `matriculas`
--
ALTER TABLE `matriculas`
  ADD PRIMARY KEY (`id_matricula`),
  ADD UNIQUE KEY `unique_persona_curso` (`persona`,`curso`),
  ADD KEY `idx_matriculas_persona` (`persona`),
  ADD KEY `idx_matriculas_curso` (`curso`);

--
-- Indices de la tabla `modulos`
--
ALTER TABLE `modulos`
  ADD PRIMARY KEY (`id_modulo`),
  ADD KEY `aplicativo` (`aplicativo`);

--
-- Indices de la tabla `municipios`
--
ALTER TABLE `municipios`
  ADD PRIMARY KEY (`id_municipio`),
  ADD KEY `departamento_numerico` (`departamento_numerico`);

--
-- Indices de la tabla `permisos`
--
ALTER TABLE `permisos`
  ADD PRIMARY KEY (`id_permiso`),
  ADD UNIQUE KEY `unique_usuario_rol_servicio` (`usuario`,`rol`,`servicio`),
  ADD KEY `rol` (`rol`),
  ADD KEY `servicio` (`servicio`);

--
-- Indices de la tabla `personas`
--
ALTER TABLE `personas`
  ADD PRIMARY KEY (`id_persona`),
  ADD UNIQUE KEY `identificacion` (`identificacion`),
  ADD KEY `municipio` (`municipio`),
  ADD KEY `idx_personas_cargo` (`cargo`),
  ADD KEY `idx_personas_estado` (`estado`),
  ADD KEY `idx_personas_identificacion` (`identificacion`);

--
-- Indices de la tabla `programas`
--
ALTER TABLE `programas`
  ADD PRIMARY KEY (`id_programa`);

--
-- Indices de la tabla `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`id_rol`),
  ADD KEY `aplicativo_numerico` (`aplicativo_numerico`);

--
-- Indices de la tabla `sedes`
--
ALTER TABLE `sedes`
  ADD PRIMARY KEY (`id_sede`),
  ADD KEY `centro_formacion_numerico` (`centro_formacion_numerico`);

--
-- Indices de la tabla `servicios`
--
ALTER TABLE `servicios`
  ADD PRIMARY KEY (`id_servicio`),
  ADD KEY `modulo` (`modulo`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id_usuario`),
  ADD UNIQUE KEY `unique_persona_aplicativo` (`persona`,`aplicativo_numerico`),
  ADD KEY `aplicativo_numerico` (`aplicativo_numerico`),
  ADD KEY `idx_usuarios_persona` (`persona`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `accesos`
--
ALTER TABLE `accesos`
  MODIFY `id_acceso` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT de la tabla `ambientes`
--
ALTER TABLE `ambientes`
  MODIFY `id_ambiente` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `aplicativos`
--
ALTER TABLE `aplicativos`
  MODIFY `id_aplicativo` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `areas`
--
ALTER TABLE `areas`
  MODIFY `id_area` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `centro_formacion`
--
ALTER TABLE `centro_formacion`
  MODIFY `id_centro` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `credenciales`
--
ALTER TABLE `credenciales`
  MODIFY `id_credencial` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `cursos`
--
ALTER TABLE `cursos`
  MODIFY `id_curso` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `departamentos`
--
ALTER TABLE `departamentos`
  MODIFY `id_departamento` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `matriculas`
--
ALTER TABLE `matriculas`
  MODIFY `id_matricula` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT de la tabla `modulos`
--
ALTER TABLE `modulos`
  MODIFY `id_modulo` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `municipios`
--
ALTER TABLE `municipios`
  MODIFY `id_municipio` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de la tabla `permisos`
--
ALTER TABLE `permisos`
  MODIFY `id_permiso` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `personas`
--
ALTER TABLE `personas`
  MODIFY `id_persona` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT de la tabla `programas`
--
ALTER TABLE `programas`
  MODIFY `id_programa` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `roles`
--
ALTER TABLE `roles`
  MODIFY `id_rol` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `sedes`
--
ALTER TABLE `sedes`
  MODIFY `id_sede` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `servicios`
--
ALTER TABLE `servicios`
  MODIFY `id_servicio` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id_usuario` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `accesos`
--
ALTER TABLE `accesos`
  ADD CONSTRAINT `accesos_ibfk_1` FOREIGN KEY (`usuario`) REFERENCES `usuarios` (`id_usuario`) ON DELETE CASCADE;

--
-- Filtros para la tabla `ambientes`
--
ALTER TABLE `ambientes`
  ADD CONSTRAINT `ambientes_ibfk_1` FOREIGN KEY (`municipio`) REFERENCES `municipios` (`id_municipio`),
  ADD CONSTRAINT `ambientes_ibfk_2` FOREIGN KEY (`sede`) REFERENCES `sedes` (`id_sede`);

--
-- Filtros para la tabla `areas`
--
ALTER TABLE `areas`
  ADD CONSTRAINT `areas_ibfk_1` FOREIGN KEY (`sede`) REFERENCES `sedes` (`id_sede`);

--
-- Filtros para la tabla `credenciales`
--
ALTER TABLE `credenciales`
  ADD CONSTRAINT `credenciales_ibfk_1` FOREIGN KEY (`rol`) REFERENCES `roles` (`id_rol`),
  ADD CONSTRAINT `credenciales_ibfk_2` FOREIGN KEY (`usuario`) REFERENCES `usuarios` (`id_usuario`) ON DELETE CASCADE;

--
-- Filtros para la tabla `cursos`
--
ALTER TABLE `cursos`
  ADD CONSTRAINT `cursos_ibfk_1` FOREIGN KEY (`area`) REFERENCES `areas` (`id_area`),
  ADD CONSTRAINT `cursos_ibfk_2` FOREIGN KEY (`programa`) REFERENCES `programas` (`id_programa`),
  ADD CONSTRAINT `cursos_ibfk_3` FOREIGN KEY (`lider`) REFERENCES `personas` (`id_persona`) ON DELETE SET NULL;

--
-- Filtros para la tabla `matriculas`
--
ALTER TABLE `matriculas`
  ADD CONSTRAINT `matriculas_ibfk_1` FOREIGN KEY (`persona`) REFERENCES `personas` (`id_persona`) ON DELETE CASCADE,
  ADD CONSTRAINT `matriculas_ibfk_2` FOREIGN KEY (`curso`) REFERENCES `cursos` (`id_curso`) ON DELETE CASCADE;

--
-- Filtros para la tabla `modulos`
--
ALTER TABLE `modulos`
  ADD CONSTRAINT `modulos_ibfk_1` FOREIGN KEY (`aplicativo`) REFERENCES `aplicativos` (`id_aplicativo`) ON DELETE CASCADE;

--
-- Filtros para la tabla `municipios`
--
ALTER TABLE `municipios`
  ADD CONSTRAINT `municipios_ibfk_1` FOREIGN KEY (`departamento_numerico`) REFERENCES `departamentos` (`id_departamento`);

--
-- Filtros para la tabla `permisos`
--
ALTER TABLE `permisos`
  ADD CONSTRAINT `permisos_ibfk_1` FOREIGN KEY (`usuario`) REFERENCES `usuarios` (`id_usuario`) ON DELETE CASCADE,
  ADD CONSTRAINT `permisos_ibfk_2` FOREIGN KEY (`rol`) REFERENCES `roles` (`id_rol`) ON DELETE CASCADE,
  ADD CONSTRAINT `permisos_ibfk_3` FOREIGN KEY (`servicio`) REFERENCES `servicios` (`id_servicio`) ON DELETE CASCADE;

--
-- Filtros para la tabla `personas`
--
ALTER TABLE `personas`
  ADD CONSTRAINT `personas_ibfk_1` FOREIGN KEY (`municipio`) REFERENCES `municipios` (`id_municipio`);

--
-- Filtros para la tabla `roles`
--
ALTER TABLE `roles`
  ADD CONSTRAINT `roles_ibfk_1` FOREIGN KEY (`aplicativo_numerico`) REFERENCES `aplicativos` (`id_aplicativo`);

--
-- Filtros para la tabla `sedes`
--
ALTER TABLE `sedes`
  ADD CONSTRAINT `sedes_ibfk_1` FOREIGN KEY (`centro_formacion_numerico`) REFERENCES `centro_formacion` (`id_centro`);

--
-- Filtros para la tabla `servicios`
--
ALTER TABLE `servicios`
  ADD CONSTRAINT `servicios_ibfk_1` FOREIGN KEY (`modulo`) REFERENCES `modulos` (`id_modulo`) ON DELETE CASCADE;

--
-- Filtros para la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD CONSTRAINT `usuarios_ibfk_1` FOREIGN KEY (`persona`) REFERENCES `personas` (`id_persona`) ON DELETE CASCADE,
  ADD CONSTRAINT `usuarios_ibfk_2` FOREIGN KEY (`aplicativo_numerico`) REFERENCES `aplicativos` (`id_aplicativo`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
