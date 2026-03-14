const express = require('express');
const router = express.Router();
const PersonaController = require('../controllers/persona.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

// Todas las rutas requieren autenticación
router.use(verifyToken);

/**
 * @route   GET /api/personas
 * @desc    Listar todas las personas (con filtros opcionales)
 * @query   cargo, estado, municipio
 * @access  Privado
 */
router.get('/', PersonaController.getAll);

/**
 * @route   GET /api/personas/cargo/:cargo
 * @desc    Obtener personas por cargo (instructor, aprendiz, etc)
 * @access  Privado
 */
router.get('/cargo/:cargo', PersonaController.getByCargo);

/**
 * @route   GET /api/personas/:id
 * @desc    Obtener persona por ID
 * @access  Privado
 */
router.get('/:id', PersonaController.getById);

/**
 * @route   POST /api/personas
 * @desc    Crear nueva persona
 * @access  Privado
 */
router.post('/', PersonaController.create);

/**
 * @route   PUT /api/personas/:id
 * @desc    Actualizar persona
 * @access  Privado
 */
router.put('/:id', PersonaController.update);

/**
 * @route   DELETE /api/personas/:id
 * @desc    Eliminar persona (soft delete)
 * @access  Privado
 */
router.delete('/:id', PersonaController.delete);

module.exports = router;