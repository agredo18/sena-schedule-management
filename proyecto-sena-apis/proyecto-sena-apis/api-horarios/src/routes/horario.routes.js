const express = require('express');
const router = express.Router();
const HorarioController = require('../controllers/horario.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

// Todas las rutas requieren autenticación
router.use(verifyToken);

/**
 * @route   GET /api/horarios
 * @desc    Listar todos los horarios con datos completos
 * @query   id_curso, id_ambiente, dia, estado
 * @access  Privado
 */
router.get('/', HorarioController.getAll);

/**
 * @route   GET /api/horarios/curso/:idCurso
 * @desc    Obtener horarios de un curso específico
 * @access  Privado
 */
router.get('/curso/:idCurso', HorarioController.getByCurso);

/**
 * @route   GET /api/horarios/:id
 * @desc    Obtener horario por ID con todos los detalles
 * @access  Privado
 */
router.get('/:id', HorarioController.getById);

/**
 * @route   POST /api/horarios
 * @desc    Crear nuevo horario (valida curso y ambiente en API Principal)
 * @access  Privado
 */
router.post('/', HorarioController.create);

/**
 * @route   PUT /api/horarios/:id
 * @desc    Actualizar horario
 * @access  Privado
 */
router.put('/:id', HorarioController.update);

/**
 * @route   DELETE /api/horarios/:id
 * @desc    Eliminar horario (soft delete)
 * @access  Privado
 */
router.delete('/:id', HorarioController.delete);

module.exports = router;