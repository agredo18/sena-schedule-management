const AsignacionAprendiz = require('../models/AsignacionAprendiz.model');
const Horario = require('../models/Horario.model');
const apiPrincipal = require('../services/apiPrincipal.service');
const { successResponse, errorResponse } = require('../utils/response.util');

class AsignacionAprendizController {

  /**
   * Listar todas las asignaciones
   * GET /api/asignaciones-aprendices
   */
  static async getAll(req, res, next) {
    try {
      const { id_horario, id_persona, estado } = req.query;

      const token = req.headers.authorization?.split(' ')[1];

      const filters = {};
      if (id_horario) filters.id_horario = id_horario;
      if (id_persona) filters.id_persona = id_persona;
      if (estado) filters.estado = estado;

      const asignaciones = await AsignacionAprendiz.findAll(filters);

      // Enriquecer con datos de API Principal
      const asignacionesCompletas = await Promise.all(
        asignaciones.map(async (asig) => {
          const horario = await Horario.findById(asig.id_horario);
          const aprendiz = await apiPrincipal.getPersona(token, asig.id_persona);
          const curso = horario ? await apiPrincipal.getCurso(token, horario.id_curso) : null;

          return {
            ...asig,
            aprendiz,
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
   * GET /api/asignaciones-aprendices/:id
   */
  static async getById(req, res, next) {
    try {
      const { id } = req.params;

      const token = req.headers.authorization?.split(' ')[1];

      const asignacion = await AsignacionAprendiz.findById(id);

      if (!asignacion) {
        return errorResponse(res, 'Asignación no encontrada', 404);
      }

      // Enriquecer con datos
      const horario = await Horario.findById(asignacion.id_horario);
      const aprendiz = await apiPrincipal.getPersona(token, asignacion.id_persona);
      const curso = horario ? await apiPrincipal.getCurso(token, horario.id_curso) : null;
      const ambiente = horario ? await apiPrincipal.getAmbiente(token, horario.id_ambiente) : null;

      const asignacionCompleta = {
        ...asignacion,
        aprendiz,
        horario,
        curso,
        ambiente
      };

      return successResponse(res, asignacionCompleta, 'Asignación encontrada', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Crear nueva asignación (valida que sea aprendiz)
   * POST /api/asignaciones-aprendices
   */
  static async create(req, res, next) {
    try {
      const { id_horario, id_persona, fecha_inicio } = req.body;

      if (!id_horario || !id_persona || !fecha_inicio) {
        return errorResponse(res, 'Faltan campos requeridos: id_horario, id_persona, fecha_inicio', 400);
      }

      const token = req.headers.authorization?.split(' ')[1];

      // Validar que el horario existe
      const horario = await Horario.findById(id_horario);
      if (!horario) {
        return errorResponse(res, 'Horario no encontrado', 404);
      }

      const esAprendiz = await apiPrincipal.esAprendiz(token, id_persona);
      if (!esAprendiz) {
        return errorResponse(res, 'La persona no existe o no es un aprendiz', 400);
      }

      // Verificar si ya está asignado
      const yaAsignado = await AsignacionAprendiz.exists(id_horario, id_persona);
      if (yaAsignado) {
        return errorResponse(res, 'Este aprendiz ya está asignado a este horario', 409);
      }

      // Crear asignación
      const asignacionId = await AsignacionAprendiz.create(req.body);
      const nuevaAsignacion = await AsignacionAprendiz.findById(asignacionId);

      // Retornar con datos completos
      const aprendiz = await apiPrincipal.getPersona(token, id_persona);
      const curso = await apiPrincipal.getCurso(token, horario.id_curso);

      const asignacionCompleta = {
        ...nuevaAsignacion,
        aprendiz,
        horario,
        curso
      };

      return successResponse(res, asignacionCompleta, 'Aprendiz asignado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Actualizar asignación
   * PUT /api/asignaciones-aprendices/:id
   */
  static async update(req, res, next) {
    try {
      const { id } = req.params;

      const asignacionExistente = await AsignacionAprendiz.findById(id);
      if (!asignacionExistente) {
        return errorResponse(res, 'Asignación no encontrada', 404);
      }

      const token = req.headers.authorization?.split(' ')[1];

      // Si se cambia el aprendiz, validar
      if (req.body.id_persona) {
        const esAprendiz = await apiPrincipal.esAprendiz(token, req.body.id_persona);
        if (!esAprendiz) {
          return errorResponse(res, 'La persona no es un aprendiz', 400);
        }
      }

      await AsignacionAprendiz.update(id, req.body);
      const asignacionActualizada = await AsignacionAprendiz.findById(id);

      return successResponse(res, asignacionActualizada, 'Asignación actualizada exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Eliminar asignación (marcar como retirado)
   * DELETE /api/asignaciones-aprendices/:id
   */
  static async delete(req, res, next) {
    try {
      const { id } = req.params;

      const asignacion = await AsignacionAprendiz.findById(id);
      if (!asignacion) {
        return errorResponse(res, 'Asignación no encontrada', 404);
      }

      await AsignacionAprendiz.delete(id);

      return successResponse(res, null, 'Aprendiz retirado del horario exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtener horarios de un aprendiz
   * GET /api/asignaciones-aprendices/aprendiz/:idAprendiz
   */
  static async getByAprendiz(req, res, next) {
    try {
      const { idAprendiz } = req.params;

      const token = req.headers.authorization?.split(' ')[1];

      // Validar que es aprendiz
      const aprendiz = await apiPrincipal.getPersona(token, idAprendiz);
      if (!aprendiz || aprendiz.cargo !== 'aprendiz') {
        return errorResponse(res, 'Aprendiz no encontrado', 404);
      }

      const asignaciones = await AsignacionAprendiz.findByAprendiz(idAprendiz);

      // Enriquecer con datos de cursos y ambientes
      const horariosCompletos = await Promise.all(
        asignaciones.map(async (asig) => {
          const curso = await apiPrincipal.getCurso(token, asig.id_curso);
          const ambiente = await apiPrincipal.getAmbiente(token, asig.id_ambiente);
          return {
            ...asig,
            curso,
            ambiente
          };
        })
      );

      return successResponse(res, {
        aprendiz,
        horarios: horariosCompletos,
        total: horariosCompletos.length
      }, 'Horarios del aprendiz obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Asignar múltiples aprendices a un horario
   * POST /api/asignaciones-aprendices/masivo
   */
  static async createMasivo(req, res, next) {
    try {
      const { id_horario, aprendices, fecha_inicio } = req.body;

      if (!id_horario || !aprendices || !Array.isArray(aprendices) || aprendices.length === 0 || !fecha_inicio) {
        return errorResponse(res, 'Se requiere id_horario, array de aprendices y fecha_inicio', 400);
      }

      const token = req.headers.authorization?.split(' ')[1];

      // Validar horario
      const horario = await Horario.findById(id_horario);
      if (!horario) {
        return errorResponse(res, 'Horario no encontrado', 404);
      }

      const resultados = {
        exitosos: [],
        fallidos: []
      };

      // Procesar cada aprendiz
      for (const id_persona of aprendices) {
        try {
          // Validar que es aprendiz
          const esAprendiz = await apiPrincipal.esAprendiz(token, id_persona);
          if (!esAprendiz) {
            resultados.fallidos.push({
              id_persona,
              motivo: 'No es un aprendiz'
            });
            continue;
          }

          // Verificar si ya está asignado
          const yaAsignado = await AsignacionAprendiz.exists(id_horario, id_persona);
          if (yaAsignado) {
            resultados.fallidos.push({
              id_persona,
              motivo: 'Ya está asignado a este horario'
            });
            continue;
          }

          // Crear asignación
          const asignacionId = await AsignacionAprendiz.create({
            id_horario,
            id_persona,
            fecha_inicio,
            estado: 'activo'
          });

          const aprendiz = await apiPrincipal.getPersona(token, id_persona);
          resultados.exitosos.push({
            id_asignacion: asignacionId,
            aprendiz
          });

        } catch (error) {
          resultados.fallidos.push({
            id_persona,
            motivo: error.message
          });
        }
      }

      return successResponse(res, {
        horario,
        total_procesados: aprendices.length,
        total_exitosos: resultados.exitosos.length,
        total_fallidos: resultados.fallidos.length,
        exitosos: resultados.exitosos,
        fallidos: resultados.fallidos
      }, 'Asignación masiva procesada', 200);

    } catch (error) {
      next(error);
    }
  }

}

module.exports = AsignacionAprendizController;