const Curso = require('../models/Curso.model');
const { successResponse, errorResponse } = require('../utils/response.util');

class CursoController {

  /**
   * Listar todos los cursos
   * GET /api/cursos
   */
  static async getAll(req, res, next) {
    try {
      const { programa, area, estado } = req.query;
      
      const filters = {};
      if (programa) filters.programa = programa;
      if (area) filters.area = area;
      if (estado) filters.estado = estado;

      const cursos = await Curso.findAll(filters);

      return successResponse(res, cursos, 'Cursos obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtener curso por ID
   * GET /api/cursos/:id
   */
  static async getById(req, res, next) {
    try {
      const { id } = req.params;

      const curso = await Curso.findById(id);

      if (!curso) {
        return errorResponse(res, 'Curso no encontrado', 404);
      }

      return successResponse(res, curso, 'Curso encontrado', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Crear nuevo curso
   * POST /api/cursos
   */
  static async create(req, res, next) {
    try {
      const { codigo, fecha_inicio, fecha_fin, area, programa } = req.body;

      // Validar campos requeridos
      if (!codigo || !fecha_inicio || !fecha_fin || !area || !programa) {
        return errorResponse(res, 'Faltan campos requeridos', 400);
      }

      // Verificar si ya existe un curso con ese código
      const cursoExistente = await Curso.findByCodigo(codigo);
      if (cursoExistente) {
        return errorResponse(res, 'Ya existe un curso con ese código', 409);
      }

      const cursoId = await Curso.create(req.body);
      const nuevoCurso = await Curso.findById(cursoId);

      return successResponse(res, nuevoCurso, 'Curso creado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Actualizar curso
   * PUT /api/cursos/:id
   */
  static async update(req, res, next) {
    try {
      const { id } = req.params;

      // Verificar que el curso existe
      const cursoExistente = await Curso.findById(id);
      if (!cursoExistente) {
        return errorResponse(res, 'Curso no encontrado', 404);
      }

      // Si se cambió el código, verificar que no exista otro curso con ese código
      if (req.body.codigo && req.body.codigo !== cursoExistente.codigo) {
        const otroCurso = await Curso.findByCodigo(req.body.codigo);
        if (otroCurso && otroCurso.id_curso != id) {
          return errorResponse(res, 'Ya existe otro curso con ese código', 409);
        }
      }

      const actualizado = await Curso.update(id, req.body);

      if (!actualizado) {
        return errorResponse(res, 'No se pudo actualizar el curso', 500);
      }

      const cursoActualizado = await Curso.findById(id);

      return successResponse(res, cursoActualizado, 'Curso actualizado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Eliminar curso (soft delete)
   * DELETE /api/cursos/:id
   */
  static async delete(req, res, next) {
    try {
      const { id } = req.params;

      const curso = await Curso.findById(id);
      if (!curso) {
        return errorResponse(res, 'Curso no encontrado', 404);
      }

      await Curso.delete(id);

      return successResponse(res, null, 'Curso eliminado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtener aprendices de un curso
   * GET /api/cursos/:id/aprendices
   */
  static async getAprendices(req, res, next) {
    try {
      const { id } = req.params;

      const curso = await Curso.findById(id);
      if (!curso) {
        return errorResponse(res, 'Curso no encontrado', 404);
      }

      const aprendices = await Curso.getAprendices(id);

      return successResponse(res, {
        curso: {
          id: curso.id_curso,
          codigo: curso.codigo,
          programa: curso.programa_nombre
        },
        aprendices,
        total: aprendices.length
      }, 'Aprendices obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

}

module.exports = CursoController;