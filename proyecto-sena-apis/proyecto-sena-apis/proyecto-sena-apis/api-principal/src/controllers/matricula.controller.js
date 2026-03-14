const Matricula = require('../models/Matricula.model');
const { successResponse, errorResponse } = require('../utils/response.util');

class MatriculaController {

  /**
   * Listar todas las matrículas
   * GET /api/matriculas
   */
  static async getAll(req, res, next) {
    try {
      const { curso, persona, estado } = req.query;
      
      const filters = {};
      if (curso) filters.curso = curso;
      if (persona) filters.persona = persona;
      if (estado) filters.estado = estado;

      const matriculas = await Matricula.findAll(filters);

      return successResponse(res, matriculas, 'Matrículas obtenidas exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtener matrícula por ID
   * GET /api/matriculas/:id
   */
  static async getById(req, res, next) {
    try {
      const { id } = req.params;

      const matricula = await Matricula.findById(id);

      if (!matricula) {
        return errorResponse(res, 'Matrícula no encontrada', 404);
      }

      return successResponse(res, matricula, 'Matrícula encontrada', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Crear nueva matrícula
   * POST /api/matriculas
   */
  static async create(req, res, next) {
    try {
      const { persona, curso, fecha_matricula } = req.body;

      if (!persona || !curso || !fecha_matricula) {
        return errorResponse(res, 'Faltan campos requeridos: persona, curso, fecha_matricula', 400);
      }

      // Verificar si ya existe la matrícula
      const matriculaExistente = await Matricula.exists(persona, curso);
      if (matriculaExistente) {
        return errorResponse(res, 'El aprendiz ya está matriculado en este curso', 409);
      }

      const matriculaId = await Matricula.create(req.body);
      const nuevaMatricula = await Matricula.findById(matriculaId);

      return successResponse(res, nuevaMatricula, 'Matrícula creada exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Actualizar matrícula
   * PUT /api/matriculas/:id
   */
  static async update(req, res, next) {
    try {
      const { id } = req.params;

      const matriculaExistente = await Matricula.findById(id);
      if (!matriculaExistente) {
        return errorResponse(res, 'Matrícula no encontrada', 404);
      }

      const actualizado = await Matricula.update(id, req.body);

      if (!actualizado) {
        return errorResponse(res, 'No se pudo actualizar la matrícula', 500);
      }

      const matriculaActualizada = await Matricula.findById(id);

      return successResponse(res, matriculaActualizada, 'Matrícula actualizada exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Eliminar matrícula (cambiar estado a cancelado)
   * DELETE /api/matriculas/:id
   */
  static async delete(req, res, next) {
    try {
      const { id } = req.params;

      const matricula = await Matricula.findById(id);
      if (!matricula) {
        return errorResponse(res, 'Matrícula no encontrada', 404);
      }

      await Matricula.delete(id);

      return successResponse(res, null, 'Matrícula cancelada exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

}

module.exports = MatriculaController;