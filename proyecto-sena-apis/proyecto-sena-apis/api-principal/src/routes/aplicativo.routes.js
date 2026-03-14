const express = require('express');
const router = express.Router();
const AplicativoController = require('../controllers/aplicativo.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

router.use(verifyToken);

router.get('/', AplicativoController.getAll);
router.get('/:id', AplicativoController.getById);
router.get('/:id/modulos', AplicativoController.getModulos);
router.get('/:id/roles', AplicativoController.getRoles);
router.get('/:id/usuarios', AplicativoController.getUsuarios);
router.post('/', AplicativoController.create);
router.put('/:id', AplicativoController.update);
router.delete('/:id', AplicativoController.delete);

module.exports = router;