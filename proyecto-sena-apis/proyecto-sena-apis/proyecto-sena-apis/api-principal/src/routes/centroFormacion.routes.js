const express = require('express');
const router = express.Router();
const CentroFormacionController = require('../controllers/centroFormacion.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

router.use(verifyToken);

router.get('/', CentroFormacionController.getAll);
router.get('/:id', CentroFormacionController.getById);
router.get('/:id/sedes', CentroFormacionController.getSedes);
router.post('/', CentroFormacionController.create);
router.put('/:id', CentroFormacionController.update);
router.delete('/:id', CentroFormacionController.delete);

module.exports = router;