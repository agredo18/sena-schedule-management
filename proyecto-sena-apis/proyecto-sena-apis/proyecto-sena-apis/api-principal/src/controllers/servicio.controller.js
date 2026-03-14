const Servicio = require('../models/Servicio.model');
const { successResponse, errorResponse } = require('../utils/response.util');

class ServicioController {

  static async getAll(req, res, next) {
    try {
      const { modulo } = req.query;
      
      const filters = {};
      if (modulo) filters.modulo = modulo;

      const servicios = await Servicio.findAll(filters);
      return successResponse(res, servicios, 'Servicios obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const { id } = req.params;
      const servicio = await Servicio.findById(id);

      if (!servicio) {
        return errorResponse(res, 'Servicio no encontrado', 404);
      }

      return successResponse(res, servicio, 'Servicio encontrado', 200);
    } catch (error) {
      next(error);
    }
  }

  static async create(req, res, next) {
    try {
      const { nombre, url, modulo } = req.body;

      if (!nombre || !url || !modulo) {
        return errorResponse(res, 'Nombre, URL y módulo son requeridos', 400);
      }

      const servicioId = await Servicio.create(req.body);
      const nuevoServicio = await Servicio.findById(servicioId);

      return successResponse(res, nuevoServicio, 'Servicio creado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const { id } = req.params;

      const servicioExistente = await Servicio.findById(id);
      if (!servicioExistente) {
        return errorResponse(res, 'Servicio no encontrado', 404);
      }

      await Servicio.update(id, req.body);
      const servicioActualizado = await Servicio.findById(id);

      return successResponse(res, servicioActualizado, 'Servicio actualizado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      const { id } = req.params;

      const servicio = await Servicio.findById(id);
      if (!servicio) {
        return errorResponse(res, 'Servicio no encontrado', 404);
      }

      await Servicio.delete(id);
      return successResponse(res, null, 'Servicio eliminado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

}

module.exports = ServicioController;