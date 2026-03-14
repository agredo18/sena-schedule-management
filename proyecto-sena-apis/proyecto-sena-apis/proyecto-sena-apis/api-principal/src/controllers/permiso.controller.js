const Permiso = require('../models/Permiso.model');
const { successResponse, errorResponse } = require('../utils/response.util');

class PermisoController {

  static async getAll(req, res, next) {
    try {
      const { usuario, rol, servicio } = req.query;
      
      const filters = {};
      if (usuario) filters.usuario = usuario;
      if (rol) filters.rol = rol;
      if (servicio) filters.servicio = servicio;

      const permisos = await Permiso.findAll(filters);
      return successResponse(res, permisos, 'Permisos obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const { id } = req.params;
      const permiso = await Permiso.findById(id);

      if (!permiso) {
        return errorResponse(res, 'Permiso no encontrado', 404);
      }

      return successResponse(res, permiso, 'Permiso encontrado', 200);
    } catch (error) {
      next(error);
    }
  }

  static async create(req, res, next) {
    try {
      const { usuario, rol, servicio } = req.body;

      if (!usuario || !rol || !servicio) {
        return errorResponse(res, 'Usuario, rol y servicio son requeridos', 400);
      }

      // Verificar si ya existe el permiso
      const permisoExistente = await Permiso.exists(usuario, rol, servicio);
      if (permisoExistente) {
        return errorResponse(res, 'El permiso ya existe', 409);
      }

      const permisoId = await Permiso.create(req.body);
      const nuevoPermiso = await Permiso.findById(permisoId);

      return successResponse(res, nuevoPermiso, 'Permiso creado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const { id } = req.params;

      const permisoExistente = await Permiso.findById(id);
      if (!permisoExistente) {
        return errorResponse(res, 'Permiso no encontrado', 404);
      }

      await Permiso.update(id, req.body);
      const permisoActualizado = await Permiso.findById(id);

      return successResponse(res, permisoActualizado, 'Permiso actualizado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      const { id } = req.params;

      const permiso = await Permiso.findById(id);
      if (!permiso) {
        return errorResponse(res, 'Permiso no encontrado', 404);
      }

      await Permiso.delete(id);
      return successResponse(res, null, 'Permiso eliminado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async getPermisosByUsuario(req, res, next) {
    try {
      const { usuarioId } = req.params;

      const permisos = await Permiso.getPermisosByUsuario(usuarioId);

      return successResponse(res, {
        usuario: usuarioId,
        permisos,
        total: permisos.length
      }, 'Permisos del usuario obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

}

module.exports = PermisoController;