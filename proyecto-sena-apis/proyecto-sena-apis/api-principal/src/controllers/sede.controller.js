const Sede = require('../models/Sede.model');
const { successResponse, errorResponse } = require('../utils/response.util');

class SedeController {

  static async getAll(req, res, next) {
    try {
      const { centro } = req.query;
      
      const filters = {};
      if (centro) filters.centro = centro;

      const sedes = await Sede.findAll(filters);
      return successResponse(res, sedes, 'Sedes obtenidas exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const { id } = req.params;
      const sede = await Sede.findById(id);

      if (!sede) {
        return errorResponse(res, 'Sede no encontrada', 404);
      }

      return successResponse(res, sede, 'Sede encontrada', 200);
    } catch (error) {
      next(error);
    }
  }

  static async create(req, res, next) {
    try {
      const { nombre, centro_formacion_numerico } = req.body;

      if (!nombre || !centro_formacion_numerico) {
        return errorResponse(res, 'Nombre y centro de formación son requeridos', 400);
      }

      const sedeId = await Sede.create(req.body);
      const nuevaSede = await Sede.findById(sedeId);

      return successResponse(res, nuevaSede, 'Sede creada exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const { id } = req.params;

      const sedeExistente = await Sede.findById(id);
      if (!sedeExistente) {
        return errorResponse(res, 'Sede no encontrada', 404);
      }

      await Sede.update(id, req.body);
      const sedeActualizada = await Sede.findById(id);

      return successResponse(res, sedeActualizada, 'Sede actualizada exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      const { id } = req.params;

      const sede = await Sede.findById(id);
      if (!sede) {
        return errorResponse(res, 'Sede no encontrada', 404);
      }

      await Sede.delete(id);
      return successResponse(res, null, 'Sede eliminada exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async getAreas(req, res, next) {
    try {
      const { id } = req.params;

      const sede = await Sede.findById(id);
      if (!sede) {
        return errorResponse(res, 'Sede no encontrada', 404);
      }

      const areas = await Sede.getAreas(id);

      return successResponse(res, {
        sede,
        areas,
        total: areas.length
      }, 'Áreas obtenidas exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

}

module.exports = SedeController;