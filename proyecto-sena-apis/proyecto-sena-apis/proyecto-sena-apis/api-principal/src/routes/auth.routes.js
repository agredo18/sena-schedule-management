const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/auth.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

/**
 * @route   POST /api/auth/login
 * @desc    Login y generación de token JWT
 * @access  Público
 */
router.post('/login', AuthController.login);

/**
 * @route   POST /api/auth/logout
 * @desc    Cerrar sesión (invalidar token)
 * @access  Privado
 */
router.post('/logout', verifyToken, AuthController.logout);

/**
 * @route   GET /api/auth/verify
 * @desc    Verificar si el token es válido
 * @access  Privado
 */
router.get('/verify', verifyToken, AuthController.verifyToken);

/**
 * @route   GET /api/auth/me
 * @desc    Obtener información del usuario autenticado
 * @access  Privado
 */
router.get('/me', verifyToken, AuthController.me);

module.exports = router;
