/**
 * Rutas de Ambientes — con RBAC
 * - GET: Administrador, Instructor, Coordinador (Ambiente)
 * - POST/PUT/DELETE: solo Administrador
 */
const express = require('express');
const router  = express.Router();
const AmbienteController = require('../../infrastructure/http/AmbienteController');
const { verifyToken }    = require('../middlewares/auth.middleware');
const { authorize }      = require('../middlewares/rbac.middleware');

router.use(verifyToken);

router.get('/',                authorize('ambientes', 'leer'),       AmbienteController.findAll);
router.get('/sede/:sedeId',    authorize('ambientes', 'leer'),       AmbienteController.findBySede);
router.get('/:id',             authorize('ambientes', 'leer'),       AmbienteController.findById);
router.post('/',               authorize('ambientes', 'crear'),      AmbienteController.create);
router.put('/:id',             authorize('ambientes', 'actualizar'), AmbienteController.update);
router.delete('/:id',          authorize('ambientes', 'eliminar'),   AmbienteController.delete);

module.exports = router;
