const express = require('express');
const router = express.Router();
const AmbienteController = require('../controllers/ambiente.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

// Todas las rutas requieren autenticación
router.use(verifyToken);

/**
 * @route   GET /api/ambientes
 * @desc    Listar todos los ambientes (con filtros opcionales)
 * @query   sede, municipio
 * @access  Privado
 */
router.get('/', AmbienteController.getAll);

/**
 * @route   GET /api/ambientes/sede/:sedeId
 * @desc    Obtener ambientes por sede
 * @access  Privado
 */
router.get('/sede/:sedeId', AmbienteController.getBySede);

/**
 * @route   GET /api/ambientes/:id
 * @desc    Obtener ambiente por ID
 * @access  Privado
 */
router.get('/:id', AmbienteController.getById);

/**
 * @route   POST /api/ambientes
 * @desc    Crear nuevo ambiente
 * @access  Privado
 */
router.post('/', AmbienteController.create);

/**
 * @route   PUT /api/ambientes/:id
 * @desc    Actualizar ambiente
 * @access  Privado
 */
router.put('/:id', AmbienteController.update);

/**
 * @route   DELETE /api/ambientes/:id
 * @desc    Eliminar ambiente
 * @access  Privado
 */
router.delete('/:id', AmbienteController.delete);

module.exports = router;  