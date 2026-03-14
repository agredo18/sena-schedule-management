const Horario = require('../models/Horario.model');
const AsignacionInstructor = require('../models/AsignacionInstructor.model');
const AsignacionAprendiz = require('../models/AsignacionAprendiz.model');
const apiPrincipal = require('../services/apiPrincipal.service');
const { successResponse, errorResponse } = require('../utils/response.util');

class HorarioController {

  /**
   * Listar todos los horarios con datos completos de API Principal
   * GET /api/horarios
   */
  static async getAll(req, res, next) {
    try {
      const { id_curso, id_ambiente, dia, estado } = req.query;

      const token = req.headers.authorization?.split(' ')[1];

      const filters = {};
      if (id_curso) filters.id_curso = id_curso;
      if (id_ambiente) filters.id_ambiente = id_ambiente;
      if (dia) filters.dia = dia;
      if (estado) filters.estado = estado;

      const horarios = await Horario.findAll(filters);

      // Enriquecer con datos de API Principal
      const horariosCompletos = await Promise.all(
        horarios.map(async (horario) => {
          const curso = await apiPrincipal.getCurso(token, horario.id_curso);
          const ambiente = await apiPrincipal.getAmbiente(token, horario.id_ambiente);
          const instructores = await AsignacionInstructor.findByHorario(horario.id_horario);
          const aprendices = await AsignacionAprendiz.findByHorario(horario.id_horario);

          return {
            ...horario,
            curso: curso || { id: horario.id_curso, nombre: 'No disponible' },
            ambiente: ambiente || { id: horario.id_ambiente, nombre: 'No disponible' },
            total_instructores: instructores.length,
            total_aprendices: aprendices.length
          };
        })
      );

      return successResponse(res, horariosCompletos, 'Horarios obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtener horario por ID con todos los detalles
   * GET /api/horarios/:id
   */
  static async getById(req, res, next) {
    try {
      const { id } = req.params;

      const token = req.headers.authorization?.split(' ')[1];

      const horario = await Horario.findById(id);

      if (!horario) {
        return errorResponse(res, 'Horario no encontrado', 404);
      }

      // Obtener datos completos
      const curso = await apiPrincipal.getCurso(token, horario.id_curso);
      const ambiente = await apiPrincipal.getAmbiente(token, horario.id_ambiente);

      // Obtener instructores asignados
      const asignacionesInstructores = await AsignacionInstructor.findByHorario(id);
      const instructores = await Promise.all(
        asignacionesInstructores.map(async (asig) => {
          const persona = await apiPrincipal.getPersona(token, asig.id_persona);
          return {
            ...asig,
            instructor: persona
          };
        })
      );

      // Obtener aprendices asignados
      const asignacionesAprendices = await AsignacionAprendiz.findByHorario(id);
      const aprendices = await Promise.all(
        asignacionesAprendices.map(async (asig) => {
          const persona = await apiPrincipal.getPersona(token, asig.id_persona);
          return {
            ...asig,
            aprendiz: persona
          };
        })
      );

      const horarioCompleto = {
        ...horario,
        curso,
        ambiente,
        instructores,
        aprendices,
        total_instructores: instructores.length,
        total_aprendices: aprendices.length
      };

      return successResponse(res, horarioCompleto, 'Horario encontrado', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Crear nuevo horario (valida curso y ambiente en API Principal)
   * POST /api/horarios
   */
  static async create(req, res, next) {
    try {
      const { id_curso, id_ambiente, dia, hora_inicio, hora_fin } = req.body;

      // Validar campos requeridos
      if (!id_curso || !id_ambiente || !dia || !hora_inicio || !hora_fin) {
        return errorResponse(res, 'Faltan campos requeridos', 400);
      }

      const token = req.headers.authorization?.split(' ')[1];

      // VALIDAR que el curso existe en API Principal
      const curso = await apiPrincipal.getCurso(token, id_curso);
      if (!curso) {
        return errorResponse(res, `El curso con ID ${id_curso} no existe en el sistema`, 404);
      }

      // VALIDAR que el ambiente existe en API Principal
      const ambiente = await apiPrincipal.getAmbiente(token, id_ambiente);
      if (!ambiente) {
        return errorResponse(res, `El ambiente con ID ${id_ambiente} no existe en el sistema`, 404);
      }

      // Verificar conflictos de horario en el ambiente
      const tieneConflicto = await Horario.hasConflict(id_ambiente, dia, hora_inicio, hora_fin);
      if (tieneConflicto) {
        return errorResponse(res, 'Ya existe un horario en este ambiente en el mismo día y hora', 409);
      }

      // Crear horario
      const horarioId = await Horario.create(req.body);
      const nuevoHorario = await Horario.findById(horarioId);

      // Retornar con datos completos
      const horarioCompleto = {
        ...nuevoHorario,
        curso,
        ambiente
      };

      return successResponse(res, horarioCompleto, 'Horario creado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Actualizar horario
   * PUT /api/horarios/:id
   */
  static async update(req, res, next) {
    try {
      const { id } = req.params;

      const horarioExistente = await Horario.findById(id);
      if (!horarioExistente) {
        return errorResponse(res, 'Horario no encontrado', 404);
      }

      const token = req.headers.authorization?.split(' ')[1];

      // Si se cambia curso o ambiente, validar que existan
      if (req.body.id_curso) {
        const curso = await apiPrincipal.getCurso(token, req.body.id_curso);
        if (!curso) {
          return errorResponse(res, `El curso con ID ${req.body.id_curso} no existe`, 404);
        }
      }

      if (req.body.id_ambiente) {
        const ambiente = await apiPrincipal.getAmbiente(token, req.body.id_ambiente);
        if (!ambiente) {
          return errorResponse(res, `El ambiente con ID ${req.body.id_ambiente} no existe`, 404);
        }
      }

      // Verificar conflictos si se cambia ambiente, día u horario
      if (req.body.id_ambiente || req.body.dia || req.body.hora_inicio || req.body.hora_fin) {
        const id_ambiente = req.body.id_ambiente || horarioExistente.id_ambiente;
        const dia = req.body.dia || horarioExistente.dia;
        const hora_inicio = req.body.hora_inicio || horarioExistente.hora_inicio;
        const hora_fin = req.body.hora_fin || horarioExistente.hora_fin;

        const tieneConflicto = await Horario.hasConflict(id_ambiente, dia, hora_inicio, hora_fin, id);
        if (tieneConflicto) {
          return errorResponse(res, 'Conflicto de horario en el ambiente', 409);
        }
      }

      await Horario.update(id, req.body);
      const horarioActualizado = await Horario.findById(id);

      return successResponse(res, horarioActualizado, 'Horario actualizado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Eliminar horario
   * DELETE /api/horarios/:id
   */
  static async delete(req, res, next) {
    try {
      const { id } = req.params;

      const horario = await Horario.findById(id);
      if (!horario) {
        return errorResponse(res, 'Horario no encontrado', 404);
      }

      await Horario.delete(id);

      return successResponse(res, null, 'Horario eliminado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtener horarios de un curso específico
   * GET /api/horarios/curso/:idCurso
   */
  static async getByCurso(req, res, next) {
    try {
      const { idCurso } = req.params;

      const token = req.headers.authorization?.split(' ')[1];

      // Validar que el curso existe
      const curso = await apiPrincipal.getCurso(token, idCurso);
      if (!curso) {
        return errorResponse(res, 'Curso no encontrado', 404);
      }

      const horarios = await Horario.findByCurso(idCurso);

      // Enriquecer con datos de ambientes
      const horariosCompletos = await Promise.all(
        horarios.map(async (horario) => {
          const ambiente = await apiPrincipal.getAmbiente(token, horario.id_ambiente);
          return {
            ...horario,
            ambiente
          };
        })
      );

      return successResponse(res, {
        curso,
        horarios: horariosCompletos,
        total: horariosCompletos.length
      }, 'Horarios del curso obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

}

module.exports = HorarioController;