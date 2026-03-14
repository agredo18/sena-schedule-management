const express = require('express');
const router = express.Router();
const ProgramaController = require('../controllers/programa.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

router.use(verifyToken);

router.get('/', ProgramaController.getAll);
router.get('/:id', ProgramaController.getById);
router.get('/:id/cursos', ProgramaController.getCursos);
router.post('/', ProgramaController.create);
router.put('/:id', ProgramaController.update);
router.delete('/:id', ProgramaController.delete);

module.exports = router;