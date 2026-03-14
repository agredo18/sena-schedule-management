const CentroFormacion = require('../models/CentroFormacion.model');
const { successResponse, errorResponse } = require('../utils/response.util');

class CentroFormacionController {

  static async getAll(req, res, next) {
    try {
      const centros = await CentroFormacion.findAll();
      return successResponse(res, centros, 'Centros de formación obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const { id } = req.params;
      const centro = await CentroFormacion.findById(id);

      if (!centro) {
        return errorResponse(res, 'Centro de formación no encontrado', 404);
      }

      return successResponse(res, centro, 'Centro de formación encontrado', 200);
    } catch (error) {
      next(error);
    }
  }

  static async create(req, res, next) {
    try {
      const { nombre } = req.body;

      if (!nombre) {
        return errorResponse(res, 'El nombre es requerido', 400);
      }

      const centroId = await CentroFormacion.create(req.body);
      const nuevoCentro = await CentroFormacion.findById(centroId);

      return successResponse(res, nuevoCentro, 'Centro de formación creado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const { id } = req.params;

      const centroExistente = await CentroFormacion.findById(id);
      if (!centroExistente) {
        return errorResponse(res, 'Centro de formación no encontrado', 404);
      }

      await CentroFormacion.update(id, req.body);
      const centroActualizado = await CentroFormacion.findById(id);

      return successResponse(res, centroActualizado, 'Centro de formación actualizado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      const { id } = req.params;

      const centro = await CentroFormacion.findById(id);
      if (!centro) {
        return errorResponse(res, 'Centro de formación no encontrado', 404);
      }

      await CentroFormacion.delete(id);
      return successResponse(res, null, 'Centro de formación eliminado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async getSedes(req, res, next) {
    try {
      const { id } = req.params;

      const centro = await CentroFormacion.findById(id);
      if (!centro) {
        return errorResponse(res, 'Centro de formación no encontrado', 404);
      }

      const sedes = await CentroFormacion.getSedes(id);

      return successResponse(res, {
        centro,
        sedes,
        total: sedes.length
      }, 'Sedes obtenidas exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

}

module.exports = CentroFormacionController;