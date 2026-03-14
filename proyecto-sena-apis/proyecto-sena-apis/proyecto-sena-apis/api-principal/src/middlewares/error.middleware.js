const { errorResponse } = require('../utils/response.util');

/**
 * Middleware para manejo global de errores
 */
const errorHandler = (err, req, res, next) => {
  console.error('❌ Error:', err);

  // Error de validación de MySQL
  if (err.code === 'ER_DUP_ENTRY') {
    return errorResponse(res, 'El registro ya existe', 409);
  }

  // Error de clave foránea
  if (err.code === 'ER_NO_REFERENCED_ROW_2') {
    return errorResponse(res, 'Referencia inválida: el registro relacionado no existe', 400);
  }

  // Error de sintaxis SQL
  if (err.code && err.code.startsWith('ER_')) {
    return errorResponse(res, 'Error en la base de datos', 500);
  }

  // Error genérico
  return errorResponse(
    res,
    err.message || 'Error interno del servidor',
    err.statusCode || 500
  );
};

/**
 * Middleware para rutas no encontradas
 */
const notFound = (req, res) => {
  return errorResponse(res, `Ruta no encontrada: ${req.originalUrl}`, 404);
};

module.exports = {
  errorHandler,
  notFound
};