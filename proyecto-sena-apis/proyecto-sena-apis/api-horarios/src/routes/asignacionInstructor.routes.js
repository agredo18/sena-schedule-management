const express = require('express');
const router = express.Router();
const AsignacionInstructorController = require('../controllers/asignacionInstructor.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

router.use(verifyToken);

/**
 * @route   GET /api/asignaciones-instructores
 * @desc    Listar todas las asignaciones de instructores
 * @query   id_horario, id_persona, estado
 * @access  Privado
 */
router.get('/', AsignacionInstructorController.getAll);

/**
 * @route   GET /api/asignaciones-instructores/instructor/:idInstructor
 * @desc    Obtener horarios asignados a un instructor
 * @access  Privado
 */
router.get('/instructor/:idInstructor', AsignacionInstructorController.getByInstructor);

/**
 * @route   GET /api/asignaciones-instructores/:id
 * @desc    Obtener asignación por ID
 * @access  Privado
 */
router.get('/:id', AsignacionInstructorController.getById);

/**
 * @route   POST /api/asignaciones-instructores
 * @desc    Asignar instructor a un horario (valida que sea instructor)
 * @access  Privado
 */
router.post('/', AsignacionInstructorController.create);

/**
 * @route   PUT /api/asignaciones-instructores/:id
 * @desc    Actualizar asignación de instructor
 * @access  Privado
 */
router.put('/:id', AsignacionInstructorController.update);

/**
 * @route   DELETE /api/asignaciones-instructores/:id
 * @desc    Eliminar asignación de instructor
 * @access  Privado
 */
router.delete('/:id', AsignacionInstructorController.delete);

module.exports = router;