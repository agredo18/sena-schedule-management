const Municipio = require('../models/Municipio.model');
const { successResponse, errorResponse } = require('../utils/response.util');

class MunicipioController {

  static async getAll(req, res, next) {
    try {
      const { departamento } = req.query;
      
      const filters = {};
      if (departamento) filters.departamento = departamento;

      const municipios = await Municipio.findAll(filters);
      return successResponse(res, municipios, 'Municipios obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const { id } = req.params;
      const municipio = await Municipio.findById(id);

      if (!municipio) {
        return errorResponse(res, 'Municipio no encontrado', 404);
      }

      return successResponse(res, municipio, 'Municipio encontrado', 200);
    } catch (error) {
      next(error);
    }
  }

  static async create(req, res, next) {
    try {
      const { nombre, departamento_numerico } = req.body;

      if (!nombre || !departamento_numerico) {
        return errorResponse(res, 'Nombre y departamento son requeridos', 400);
      }

      const municipioId = await Municipio.create(req.body);
      const nuevoMunicipio = await Municipio.findById(municipioId);

      return successResponse(res, nuevoMunicipio, 'Municipio creado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const { id } = req.params;

      const municipioExistente = await Municipio.findById(id);
      if (!municipioExistente) {
        return errorResponse(res, 'Municipio no encontrado', 404);
      }

      await Municipio.update(id, req.body);
      const municipioActualizado = await Municipio.findById(id);

      return successResponse(res, municipioActualizado, 'Municipio actualizado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      const { id } = req.params;

      const municipio = await Municipio.findById(id);
      if (!municipio) {
        return errorResponse(res, 'Municipio no encontrado', 404);
      }

      await Municipio.delete(id);
      return successResponse(res, null, 'Municipio eliminado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

}

module.exports = MunicipioController;