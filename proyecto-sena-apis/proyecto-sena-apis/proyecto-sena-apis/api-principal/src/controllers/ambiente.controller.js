const Ambiente = require('../models/Ambiente.model');
const { successResponse, errorResponse } = require('../utils/response.util');

class AmbienteController {

  /**
   * Listar todos los ambientes
   * GET /api/ambientes
   */
  static async getAll(req, res, next) {
    try {
      const { sede, municipio } = req.query;
      
      const filters = {};
      if (sede) filters.sede = sede;
      if (municipio) filters.municipio = municipio;

      const ambientes = await Ambiente.findAll(filters);

      return successResponse(res, ambientes, 'Ambientes obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtener ambiente por ID
   * GET /api/ambientes/:id
   */
  static async getById(req, res, next) {
    try {
      const { id } = req.params;

      const ambiente = await Ambiente.findById(id);

      if (!ambiente) {
        return errorResponse(res, 'Ambiente no encontrado', 404);
      }

      return successResponse(res, ambiente, 'Ambiente encontrado', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Crear nuevo ambiente
   * POST /api/ambientes
   */
  static async create(req, res, next) {
    try {
      const { nombre, municipio, sede } = req.body;

      // Validar campos requeridos
      if (!nombre || !municipio || !sede) {
        return errorResponse(res, 'Faltan campos requeridos: nombre, municipio, sede', 400);
      }

      const ambienteId = await Ambiente.create(req.body);
      const nuevoAmbiente = await Ambiente.findById(ambienteId);

      return successResponse(res, nuevoAmbiente, 'Ambiente creado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Actualizar ambiente
   * PUT /api/ambientes/:id
   */
  static async update(req, res, next) {
    try {
      const { id } = req.params;

      // Verificar que el ambiente existe
      const ambienteExistente = await Ambiente.findById(id);
      if (!ambienteExistente) {
        return errorResponse(res, 'Ambiente no encontrado', 404);
      }

      const actualizado = await Ambiente.update(id, req.body);

      if (!actualizado) {
        return errorResponse(res, 'No se pudo actualizar el ambiente', 500);
      }

      const ambienteActualizado = await Ambiente.findById(id);

      return successResponse(res, ambienteActualizado, 'Ambiente actualizado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Eliminar ambiente
   * DELETE /api/ambientes/:id
   */
  static async delete(req, res, next) {
    try {
      const { id } = req.params;

      const ambiente = await Ambiente.findById(id);
      if (!ambiente) {
        return errorResponse(res, 'Ambiente no encontrado', 404);
      }

      await Ambiente.delete(id);

      return successResponse(res, null, 'Ambiente eliminado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtener ambientes por sede
   * GET /api/ambientes/sede/:sedeId
   */
  static async getBySede(req, res, next) {
    try {
      const { sedeId } = req.params;

      const ambientes = await Ambiente.findBySede(sedeId);

      return successResponse(res, ambientes, 'Ambientes obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

}

module.exports = AmbienteController;