/**
 * Rutas de Usuarios — con RBAC
 * - GET: Administrador, Instructor
 * - POST/PUT/DELETE: solo Administrador
 */
const express = require('express');
const router  = express.Router();
const UsuarioController = require('../../infrastructure/http/UsuarioController');
const { verifyToken }   = require('../middlewares/auth.middleware');
const { authorize }     = require('../middlewares/rbac.middleware');

router.use(verifyToken);

router.get('/',     authorize('usuarios', 'leer'),       UsuarioController.findAll);
router.get('/:id',  authorize('usuarios', 'leer'),       UsuarioController.findById);
router.post('/',    authorize('usuarios', 'crear'),      UsuarioController.create);
router.put('/:id',  authorize('usuarios', 'actualizar'), UsuarioController.update);
router.delete('/:id', authorize('usuarios', 'eliminar'), UsuarioController.delete);

module.exports = router;
