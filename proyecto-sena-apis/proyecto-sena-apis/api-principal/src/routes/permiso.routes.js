const express = require('express');
const router = express.Router();
const PermisoController = require('../controllers/permiso.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

router.use(verifyToken);

router.get('/', PermisoController.getAll);
router.get('/:id', PermisoController.getById);
router.get('/usuario/:usuarioId', PermisoController.getPermisosByUsuario);
router.post('/', PermisoController.create);
router.put('/:id', PermisoController.update);
router.delete('/:id', PermisoController.delete);

module.exports = router;