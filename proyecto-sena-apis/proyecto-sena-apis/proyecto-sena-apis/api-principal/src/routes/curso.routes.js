const express = require('express');
const router = express.Router();
const CursoController = require('../controllers/curso.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

// Todas las rutas requieren autenticación
router.use(verifyToken);

/**
 * @route   GET /api/cursos
 * @desc    Listar todos los cursos (con filtros opcionales)
 * @query   programa, area, estado
 * @access  Privado
 */
router.get('/', CursoController.getAll);

/**
 * @route   GET /api/cursos/:id
 * @desc    Obtener curso por ID
 * @access  Privado
 */
router.get('/:id', CursoController.getById);

/**
 * @route   GET /api/cursos/:id/aprendices
 * @desc    Obtener aprendices matriculados en un curso
 * @access  Privado
 */
router.get('/:id/aprendices', CursoController.getAprendices);

/**
 * @route   POST /api/cursos
 * @desc    Crear nuevo curso
 * @access  Privado
 */
router.post('/', CursoController.create);

/**
 * @route   PUT /api/cursos/:id
 * @desc    Actualizar curso
 * @access  Privado
 */
router.put('/:id', CursoController.update);

/**
 * @route   DELETE /api/cursos/:id
 * @desc    Eliminar curso (soft delete)
 * @access  Privado
 */
router.delete('/:id', CursoController.delete);

module.exports = router;
