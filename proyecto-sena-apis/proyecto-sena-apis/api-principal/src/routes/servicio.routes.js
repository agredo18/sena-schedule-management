const express = require('express');
const router = express.Router();
const ServicioController = require('../controllers/servicio.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

router.use(verifyToken);

router.get('/', ServicioController.getAll);
router.get('/:id', ServicioController.getById);
router.post('/', ServicioController.create);
router.put('/:id', ServicioController.update);
router.delete('/:id', ServicioController.delete);

module.exports = router;