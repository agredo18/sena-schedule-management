const Departamento = require('../models/Departamento.model');
const { successResponse, errorResponse } = require('../utils/response.util');

class DepartamentoController {

  static async getAll(req, res, next) {
    try {
      const departamentos = await Departamento.findAll();
      return successResponse(res, departamentos, 'Departamentos obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const { id } = req.params;
      const departamento = await Departamento.findById(id);

      if (!departamento) {
        return errorResponse(res, 'Departamento no encontrado', 404);
      }

      return successResponse(res, departamento, 'Departamento encontrado', 200);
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

      const departamentoId = await Departamento.create(req.body);
      const nuevoDepartamento = await Departamento.findById(departamentoId);

      return successResponse(res, nuevoDepartamento, 'Departamento creado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const { id } = req.params;

      const departamentoExistente = await Departamento.findById(id);
      if (!departamentoExistente) {
        return errorResponse(res, 'Departamento no encontrado', 404);
      }

      await Departamento.update(id, req.body);
      const departamentoActualizado = await Departamento.findById(id);

      return successResponse(res, departamentoActualizado, 'Departamento actualizado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      const { id } = req.params;

      const departamento = await Departamento.findById(id);
      if (!departamento) {
        return errorResponse(res, 'Departamento no encontrado', 404);
      }

      await Departamento.delete(id);
      return successResponse(res, null, 'Departamento eliminado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async getMunicipios(req, res, next) {
    try {
      const { id } = req.params;

      const departamento = await Departamento.findById(id);
      if (!departamento) {
        return errorResponse(res, 'Departamento no encontrado', 404);
      }

      const municipios = await Departamento.getMunicipios(id);

      return successResponse(res, {
        departamento,
        municipios,
        total: municipios.length
      }, 'Municipios obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

}

module.exports = DepartamentoController;