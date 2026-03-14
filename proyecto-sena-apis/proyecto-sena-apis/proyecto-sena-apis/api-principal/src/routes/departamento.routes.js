const express = require('express');
const router = express.Router();
const DepartamentoController = require('../controllers/departamento.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

router.use(verifyToken);

router.get('/', DepartamentoController.getAll);
router.get('/:id', DepartamentoController.getById);
router.get('/:id/municipios', DepartamentoController.getMunicipios);
router.post('/', DepartamentoController.create);
router.put('/:id', DepartamentoController.update);
router.delete('/:id', DepartamentoController.delete);

module.exports = router;