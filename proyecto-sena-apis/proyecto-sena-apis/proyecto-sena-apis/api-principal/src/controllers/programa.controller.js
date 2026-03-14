const Programa = require('../models/Programa.model');
const { successResponse, errorResponse } = require('../utils/response.util');

class ProgramaController {

  /**
   * Listar todos los programas
   * GET /api/programas
   */
  static async getAll(req, res, next) {
    try {
      const { tipo } = req.query;
      
      const filters = {};
      if (tipo) filters.tipo = tipo;

      const programas = await Programa.findAll(filters);

      return successResponse(res, programas, 'Programas obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtener programa por ID
   * GET /api/programas/:id
   */
  static async getById(req, res, next) {
    try {
      const { id } = req.params;

      const programa = await Programa.findById(id);

      if (!programa) {
        return errorResponse(res, 'Programa no encontrado', 404);
      }

      return successResponse(res, programa, 'Programa encontrado', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Crear nuevo programa
   * POST /api/programas
   */
  static async create(req, res, next) {
    try {
      const { nombre, tipo } = req.body;

      if (!nombre || !tipo) {
        return errorResponse(res, 'Faltan campos requeridos: nombre, tipo', 400);
      }

      const programaId = await Programa.create(req.body);
      const nuevoPrograma = await Programa.findById(programaId);

      return successResponse(res, nuevoPrograma, 'Programa creado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Actualizar programa
   * PUT /api/programas/:id
   */
  static async update(req, res, next) {
    try {
      const { id } = req.params;

      const programaExistente = await Programa.findById(id);
      if (!programaExistente) {
        return errorResponse(res, 'Programa no encontrado', 404);
      }

      const actualizado = await Programa.update(id, req.body);

      if (!actualizado) {
        return errorResponse(res, 'No se pudo actualizar el programa', 500);
      }

      const programaActualizado = await Programa.findById(id);

      return successResponse(res, programaActualizado, 'Programa actualizado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Eliminar programa
   * DELETE /api/programas/:id
   */
  static async delete(req, res, next) {
    try {
      const { id } = req.params;

      const programa = await Programa.findById(id);
      if (!programa) {
        return errorResponse(res, 'Programa no encontrado', 404);
      }

      await Programa.delete(id);

      return successResponse(res, null, 'Programa eliminado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtener cursos de un programa
   * GET /api/programas/:id/cursos
   */
  static async getCursos(req, res, next) {
    try {
      const { id } = req.params;

      const programa = await Programa.findById(id);
      if (!programa) {
        return errorResponse(res, 'Programa no encontrado', 404);
      }

      const cursos = await Programa.getCursos(id);

      return successResponse(res, {
        programa,
        cursos,
        total: cursos.length
      }, 'Cursos obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

}

module.exports = ProgramaController;