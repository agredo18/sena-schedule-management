const express = require('express');
const router = express.Router();
const MunicipioController = require('../controllers/municipio.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

router.use(verifyToken);

router.get('/', MunicipioController.getAll);
router.get('/:id', MunicipioController.getById);
router.post('/', MunicipioController.create);
router.put('/:id', MunicipioController.update);
router.delete('/:id', MunicipioController.delete);

module.exports = router;