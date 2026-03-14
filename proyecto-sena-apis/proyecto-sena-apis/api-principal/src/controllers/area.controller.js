const Area = require('../models/Area.model');
const { successResponse, errorResponse } = require('../utils/response.util');

class AreaController {

  static async getAll(req, res, next) {
    try {
      const { sede } = req.query;
      
      const filters = {};
      if (sede) filters.sede = sede;

      const areas = await Area.findAll(filters);
      return successResponse(res, areas, 'Áreas obtenidas exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const { id } = req.params;
      const area = await Area.findById(id);

      if (!area) {
        return errorResponse(res, 'Área no encontrada', 404);
      }

      return successResponse(res, area, 'Área encontrada', 200);
    } catch (error) {
      next(error);
    }
  }

  static async create(req, res, next) {
    try {
      const { nombre, sede } = req.body;

      if (!nombre || !sede) {
        return errorResponse(res, 'Nombre y sede son requeridos', 400);
      }

      const areaId = await Area.create(req.body);
      const nuevaArea = await Area.findById(areaId);

      return successResponse(res, nuevaArea, 'Área creada exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const { id } = req.params;

      const areaExistente = await Area.findById(id);
      if (!areaExistente) {
        return errorResponse(res, 'Área no encontrada', 404);
      }

      await Area.update(id, req.body);
      const areaActualizada = await Area.findById(id);

      return successResponse(res, areaActualizada, 'Área actualizada exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      const { id } = req.params;

      const area = await Area.findById(id);
      if (!area) {
        return errorResponse(res, 'Área no encontrada', 404);
      }

      await Area.delete(id);
      return successResponse(res, null, 'Área eliminada exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

}

module.exports = AreaController;