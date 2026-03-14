const express = require('express');
const router = express.Router();
const MatriculaController = require('../controllers/matricula.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

router.use(verifyToken);

router.get('/', MatriculaController.getAll);
router.get('/:id', MatriculaController.getById);
router.post('/', MatriculaController.create);
router.put('/:id', MatriculaController.update);
router.delete('/:id', MatriculaController.delete);

module.exports = router;