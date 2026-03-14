/**
 * RBAC Middleware — authorize(modulo, accion)
 *
 * Uso en rutas:
 *   router.post('/ambientes', verifyToken, authorize('ambientes', 'crear'), controller)
 *   router.get('/ambientes',  verifyToken, authorize('ambientes', 'leer'), controller)
 *
 * Requiere que verifyToken haya sido ejecutado primero (req.user debe existir)
 */
const { PERMISOS } = require('./roles.enum');
const { errorResponse } = require('../utils/response.util');

/**
 * @param {string} modulo  — nombre del módulo (ej: 'ambientes', 'fichas')
 * @param {string} accion  — 'leer' | 'crear' | 'actualizar' | 'eliminar'
 */
const authorize = (modulo, accion) => {
  return (req, res, next) => {
    try {
      const user = req.user;

      if (!user) {
        return errorResponse(res, 'Usuario no autenticado', 401);
      }

      // El token tiene el campo 'rol' con el nombre del rol (ej: "Administrador")
      const rol = user.rol;
      const permisosRol = PERMISOS[rol];

      if (!permisosRol) {
        return errorResponse(res, `Rol "${rol}" no reconocido o sin permisos configurados`, 403);
      }

      const permisosModulo = permisosRol[modulo];

      if (!permisosModulo) {
        return errorResponse(res, `No tienes acceso al módulo "${modulo}"`, 403);
      }

      if (!permisosModulo[accion]) {
        return errorResponse(
          res,
          `No tienes permiso para "${accion}" en el módulo "${modulo}"`,
          403
        );
      }

      next();
    } catch (error) {
      return errorResponse(res, 'Error al verificar permisos', 500);
    }
  };
};

module.exports = { authorize };
