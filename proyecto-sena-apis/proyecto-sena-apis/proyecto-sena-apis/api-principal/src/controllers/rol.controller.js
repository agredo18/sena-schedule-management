const Rol = require('../models/Rol.model');
const { successResponse, errorResponse } = require('../utils/response.util');

class RolController {

  static async getAll(req, res, next) {
    try {
      const roles = await Rol.findAll();
      return successResponse(res, roles, 'Roles obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const { id } = req.params;
      const rol = await Rol.findById(id);

      if (!rol) {
        return errorResponse(res, 'Rol no encontrado', 404);
      }

      return successResponse(res, rol, 'Rol encontrado', 200);
    } catch (error) {
      next(error);
    }
  }

  static async create(req, res, next) {
    try {
      const { nombre, aplicativo_numerico } = req.body;

      if (!nombre || !aplicativo_numerico) {
        return errorResponse(res, 'Nombre y aplicativo son requeridos', 400);
      }

      const rolId = await Rol.create(req.body);
      const nuevoRol = await Rol.findById(rolId);

      return successResponse(res, nuevoRol, 'Rol creado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const { id } = req.params;

      const rolExistente = await Rol.findById(id);
      if (!rolExistente) {
        return errorResponse(res, 'Rol no encontrado', 404);
      }

      await Rol.update(id, req.body);
      const rolActualizado = await Rol.findById(id);

      return successResponse(res, rolActualizado, 'Rol actualizado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      const { id } = req.params;

      const rol = await Rol.findById(id);
      if (!rol) {
        return errorResponse(res, 'Rol no encontrado', 404);
      }

      await Rol.delete(id);
      return successResponse(res, null, 'Rol eliminado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

}

module.exports = RolController;