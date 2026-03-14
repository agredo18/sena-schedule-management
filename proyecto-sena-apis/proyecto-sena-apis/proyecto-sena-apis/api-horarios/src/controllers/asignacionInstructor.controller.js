const AsignacionInstructor = require('../models/AsignacionInstructor.model');
const Horario = require('../models/Horario.model');
const apiPrincipal = require('../services/apiPrincipal.service');
const { successResponse, errorResponse } = require('../utils/response.util');

class AsignacionInstructorController {

  /**
   * Listar todas las asignaciones
   * GET /api/asignaciones-instructores
   */
  static async getAll(req, res, next) {
    try {
      const { id_horario, id_persona, estado } = req.query;

      const token = req.headers.authorization?.split(' ')[1];

      const filters = {};
      if (id_horario) filters.id_horario = id_horario;
      if (id_persona) filters.id_persona = id_persona;
      if (estado) filters.estado = estado;

      const asignaciones = await AsignacionInstructor.findAll(filters);

      // Enriquecer con datos de API Principal
      const asignacionesCompletas = await Promise.all(
        asignaciones.map(async (asig) => {
          const horario = await Horario.findById(asig.id_horario);
          const instructor = await apiPrincipal.getPersona(token, asig.id_persona);
          const curso = horario ? await apiPrincipal.getCurso(token, horario.id_curso) : null;

          return {
            ...asig,
            instructor,
            horario,
            curso
          };
        })
      );

      return successResponse(res, asignacionesCompletas, 'Asignaciones obtenidas exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtener asignación por ID
   * GET /api/asignaciones-instructores/:id
   */
  static async getById(req, res, next) {
    try {
      const { id } = req.params;

      const token = req.headers.authorization?.split(' ')[1];

      const asignacion = await AsignacionInstructor.findById(id);

      if (!asignacion) {
        return errorResponse(res, 'Asignación no encontrada', 404);
      }

      // Enriquecer con datos
      const horario = await Horario.findById(asignacion.id_horario);
      const instructor = await apiPrincipal.getPersona(token, asignacion.id_persona);
      const curso = horario ? await apiPrincipal.getCurso(token, horario.id_curso) : null;

      const asignacionCompleta = {
        ...asignacion,
        instructor,
        horario,
        curso
      };

      return successResponse(res, asignacionCompleta, 'Asignación encontrada', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Crear nueva asignación (valida que sea instructor)
   * POST /api/asignaciones-instructores
   */
  static async create(req, res, next) {
    try {
      const { id_horario, id_persona, fecha_inicio, horas } = req.body;

      if (!id_horario || !id_persona || !fecha_inicio || !horas) {
        return errorResponse(res, 'Faltan campos requeridos', 400);
      }

      const token = req.headers.authorization?.split(' ')[1];

      // Validar que el horario existe
      const horario = await Horario.findById(id_horario);
      if (!horario) {
        return errorResponse(res, 'Horario no encontrado', 404);
      }

      // VALIDAR que la persona existe y es instructor
      const esInstructor = await apiPrincipal.esInstructor(token, id_persona);
      if (!esInstructor) {
        return errorResponse(res, 'La persona no existe o no es un instructor', 400);
      }

      // Verificar si ya está asignado
      const yaAsignado = await AsignacionInstructor.exists(id_horario, id_persona);
      if (yaAsignado) {
        return errorResponse(res, 'Este instructor ya está asignado a este horario', 409);
      }

      // Crear asignación
      const asignacionId = await AsignacionInstructor.create(req.body);
      const nuevaAsignacion = await AsignacionInstructor.findById(asignacionId);

      // Retornar con datos completos
      const instructor = await apiPrincipal.getPersona(token, id_persona);
      const asignacionCompleta = {
        ...nuevaAsignacion,
        instructor,
        horario
      };

      return successResponse(res, asignacionCompleta, 'Instructor asignado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Actualizar asignación
   * PUT /api/asignaciones-instructores/:id
   */
  static async update(req, res, next) {
    try {
      const { id } = req.params;

      const asignacionExistente = await AsignacionInstructor.findById(id);
      if (!asignacionExistente) {
        return errorResponse(res, 'Asignación no encontrada', 404);
      }

      const token = req.headers.authorization?.split(' ')[1];

      // Si se cambia el instructor, validar
      if (req.body.id_persona) {
        const esInstructor = await apiPrincipal.esInstructor(token, req.body.id_persona);
        if (!esInstructor) {
          return errorResponse(res, 'La persona no es un instructor', 400);
        }
      }

      await AsignacionInstructor.update(id, req.body);
      const asignacionActualizada = await AsignacionInstructor.findById(id);

      return successResponse(res, asignacionActualizada, 'Asignación actualizada exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Eliminar asignación
   * DELETE /api/asignaciones-instructores/:id
   */
  static async delete(req, res, next) {
    try {
      const { id } = req.params;

      const asignacion = await AsignacionInstructor.findById(id);
      if (!asignacion) {
        return errorResponse(res, 'Asignación no encontrada', 404);
      }

      await AsignacionInstructor.delete(id);

      return successResponse(res, null, 'Asignación eliminada exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtener horarios de un instructor
   * GET /api/asignaciones-instructores/instructor/:idInstructor
   */
  static async getByInstructor(req, res, next) {
    try {
      const { idInstructor } = req.params;

      const token = req.headers.authorization?.split(' ')[1];

      // Validar que es instructor
      const instructor = await apiPrincipal.getPersona(token, idInstructor);
      if (!instructor || instructor.cargo !== 'instructor') {
        return errorResponse(res, 'Instructor no encontrado', 404);
      }

      const asignaciones = await AsignacionInstructor.findByInstructor(idInstructor);

      return successResponse(res, {
        instructor,
        horarios: asignaciones,
        total: asignaciones.length
      }, 'Horarios del instructor obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

}

module.exports = AsignacionInstructorController;