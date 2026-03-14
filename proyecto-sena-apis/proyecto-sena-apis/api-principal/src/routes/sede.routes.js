const express = require('express');
const router = express.Router();
const SedeController = require('../controllers/sede.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

router.use(verifyToken);

router.get('/', SedeController.getAll);
router.get('/:id', SedeController.getById);
router.get('/:id/areas', SedeController.getAreas);
router.post('/', SedeController.create);
router.put('/:id', SedeController.update);
router.delete('/:id', SedeController.delete);

module.exports = router;