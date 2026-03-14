const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Credencial = require('../models/Credencial.model');
const Acceso = require('../models/Acceso.model');
const jwtConfig = require('../config/jwt');
const { successResponse, errorResponse } = require('../utils/response.util');

class AuthController {

  /**
   * Login - Generar token JWT
   * POST /api/auth/login
   */
  static async login(req, res, next) {
    try {
      const { login, password } = req.body;

      // Validar campos requeridos
      if (!login || !password) {
        return errorResponse(res, 'Login y contraseña son requeridos', 400);
      }

      // Buscar usuario por login
      const credencial = await Credencial.findByLogin(login);

      if (!credencial) {
        return errorResponse(res, 'Credenciales inválidas', 401);
      }

      // Verificar contraseña
      const passwordValida = await bcrypt.compare(password, credencial.password);

      if (!passwordValida) {
        return errorResponse(res, 'Credenciales inválidas', 401);
      }

      // Generar token JWT
      const payload = {
        id_credencial: credencial.id_credencial,
        id_usuario: credencial.usuario,
        id_persona: credencial.persona,
        login: credencial.login,
        rol: credencial.rol_nombre,
        nombre: credencial.nombre,
        apellido: credencial.apellido,
        cargo: credencial.cargo
      };

      const token = jwt.sign(payload, jwtConfig.secret, {
        expiresIn: jwtConfig.expiresIn
      });

      // Registrar acceso en la base de datos
      await Acceso.registrarAcceso(token, credencial.usuario);

      // Respuesta exitosa
      return successResponse(res, {
        token,
        tipo: 'Bearer',
        expiraEn: jwtConfig.expiresIn,
        usuario: {
          id: credencial.usuario,
          persona: credencial.persona,
          nombre: `${credencial.nombre} ${credencial.apellido}`,
          login: credencial.login,
          rol: credencial.rol_nombre,
          cargo: credencial.cargo
        }
      }, 'Login exitoso', 200);

    } catch (error) {
      next(error);
    }
  }

  /**
   * Logout - Cerrar sesión
   * POST /api/auth/logout
   */
  static async logout(req, res, next) {
    try {
      const authHeader = req.headers['authorization'];
      
      if (!authHeader) {
        return errorResponse(res, 'Token no proporcionado', 400);
      }

      const token = authHeader.split(' ')[1];

      if (!token) {
        return errorResponse(res, 'Token inválido', 400);
      }

      // Marcar token como inactivo
      await Acceso.cerrarSesion(token);

      return successResponse(res, null, 'Sesión cerrada exitosamente', 200);

    } catch (error) {
      next(error);
    }
  }

  /**
   * Verificar token (útil para validar sesiones)
   * GET /api/auth/verify
   */
  static async verifyToken(req, res, next) {
    try {
      // Si llegó aquí, el token ya fue validado por el middleware
      return successResponse(res, {
        usuario: req.user
      }, 'Token válido', 200);

    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtener información del usuario autenticado
   * GET /api/auth/me
   */
  static async me(req, res, next) {
    try {
      return successResponse(res, {
        usuario: req.user
      }, 'Información del usuario', 200);

    } catch (error) {
      next(error);
    }
  }

}

module.exports = AuthController;