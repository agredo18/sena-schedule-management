const jwt = require('jsonwebtoken');
const jwtConfig = require('../config/jwt');
const { errorResponse } = require('../utils/response.util');

/**
 * Middleware para verificar el token JWT
 * Usa la MISMA configuración que la API Principal
 */
const verifyToken = (req, res, next) => {
  try {
    // Obtener el token del header Authorization
    const authHeader = req.headers['authorization'];
    
    if (!authHeader) {
      return errorResponse(res, 'Token no proporcionado', 401);
    }

    // El formato debe ser: "Bearer TOKEN"
    const token = authHeader.split(' ')[1];

    if (!token) {
      return errorResponse(res, 'Formato de token inválido', 401);
    }

    // Verificar el token usando la MISMA SECRET que API Principal
    jwt.verify(token, jwtConfig.secret, (err, decoded) => {
      if (err) {
        if (err.name === 'TokenExpiredError') {
          return errorResponse(res, 'Token expirado', 401);
        }
        return errorResponse(res, 'Token inválido', 401);
      }

      // Guardar la información del usuario en la petición
      req.user = decoded;
      next();
    });

  } catch (error) {
    return errorResponse(res, 'Error al verificar el token', 500);
  }
};

module.exports = {
  verifyToken
};