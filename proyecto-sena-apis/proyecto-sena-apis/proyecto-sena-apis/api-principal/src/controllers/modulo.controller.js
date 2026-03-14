const Modulo = require('../models/Modulo.model');
const { successResponse, errorResponse } = require('../utils/response.util');

class ModuloController {

  static async getAll(req, res, next) {
    try {
      const { aplicativo } = req.query;
      
      const filters = {};
      if (aplicativo) filters.aplicativo = aplicativo;

      const modulos = await Modulo.findAll(filters);
      return successResponse(res, modulos, 'Módulos obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const { id } = req.params;
      const modulo = await Modulo.findById(id);

      if (!modulo) {
        return errorResponse(res, 'Módulo no encontrado', 404);
      }

      return successResponse(res, modulo, 'Módulo encontrado', 200);
    } catch (error) {
      next(error);
    }
  }

  static async create(req, res, next) {
    try {
      const { aplicativo, modulo } = req.body;

      if (!aplicativo || !modulo) {
        return errorResponse(res, 'Aplicativo y módulo son requeridos', 400);
      }

      const moduloId = await Modulo.create(req.body);
      const nuevoModulo = await Modulo.findById(moduloId);

      return successResponse(res, nuevoModulo, 'Módulo creado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const { id } = req.params;

      const moduloExistente = await Modulo.findById(id);
      if (!moduloExistente) {
        return errorResponse(res, 'Módulo no encontrado', 404);
      }

      await Modulo.update(id, req.body);
      const moduloActualizado = await Modulo.findById(id);

      return successResponse(res, moduloActualizado, 'Módulo actualizado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      const { id } = req.params;

      const modulo = await Modulo.findById(id);
      if (!modulo) {
        return errorResponse(res, 'Módulo no encontrado', 404);
      }

      await Modulo.delete(id);
      return successResponse(res, null, 'Módulo eliminado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async getServicios(req, res, next) {
    try {
      const { id } = req.params;

      const modulo = await Modulo.findById(id);
      if (!modulo) {
        return errorResponse(res, 'Módulo no encontrado', 404);
      }

      const servicios = await Modulo.getServicios(id);

      return successResponse(res, {
        modulo,
        servicios,
        total: servicios.length
      }, 'Servicios obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

}

module.exports = ModuloController;