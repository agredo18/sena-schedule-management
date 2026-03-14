const express = require('express');
const router = express.Router();
const ModuloController = require('../controllers/modulo.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

router.use(verifyToken);

router.get('/', ModuloController.getAll);
router.get('/:id', ModuloController.getById);
router.get('/:id/servicios', ModuloController.getServicios);
router.post('/', ModuloController.create);
router.put('/:id', ModuloController.update);
router.delete('/:id', ModuloController.delete);

module.exports = router;