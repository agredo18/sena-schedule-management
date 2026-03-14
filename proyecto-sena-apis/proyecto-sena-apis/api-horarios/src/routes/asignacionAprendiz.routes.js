const express = require('express');
const router = express.Router();
const AsignacionAprendizController = require('../controllers/asignacionAprendiz.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

router.use(verifyToken);

/**
 * @route   GET /api/asignaciones-aprendices
 * @desc    Listar todas las asignaciones de aprendices
 * @query   id_horario, id_persona, estado
 * @access  Privado
 */
router.get('/', AsignacionAprendizController.getAll);

/**
 * @route   GET /api/asignaciones-aprendices/aprendiz/:idAprendiz
 * @desc    Obtener horarios asignados a un aprendiz
 * @access  Privado
 */
router.get('/aprendiz/:idAprendiz', AsignacionAprendizController.getByAprendiz);

/**
 * @route   GET /api/asignaciones-aprendices/:id
 * @desc    Obtener asignación por ID
 * @access  Privado
 */
router.get('/:id', AsignacionAprendizController.getById);

/**
 * @route   POST /api/asignaciones-aprendices
 * @desc    Asignar aprendiz a un horario (valida que sea aprendiz)
 * @access  Privado
 */
router.post('/', AsignacionAprendizController.create);

/**
 * @route   POST /api/asignaciones-aprendices/masivo
 * @desc    Asignar múltiples aprendices a un horario
 * @access  Privado
 */
router.post('/masivo', AsignacionAprendizController.createMasivo);

/**
 * @route   PUT /api/asignaciones-aprendices/:id
 * @desc    Actualizar asignación de aprendiz
 * @access  Privado
 */
router.put('/:id', AsignacionAprendizController.update);

/**
 * @route   DELETE /api/asignaciones-aprendices/:id
 * @desc    Eliminar asignación de aprendiz (retirar)
 * @access  Privado
 */
router.delete('/:id', AsignacionAprendizController.delete);

module.exports = router;