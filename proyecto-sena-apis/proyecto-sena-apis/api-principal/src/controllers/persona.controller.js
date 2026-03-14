const Persona = require('../models/Persona.model');
const { successResponse, errorResponse } = require('../utils/response.util');

class PersonaController {

  /**
   * Listar todas las personas
   * GET /api/personas
   */
  static async getAll(req, res, next) {
    try {
      const { cargo, estado, municipio } = req.query;
      
      const filters = {};
      if (cargo) filters.cargo = cargo;
      if (estado) filters.estado = estado;
      if (municipio) filters.municipio = municipio;

      const personas = await Persona.findAll(filters);

      return successResponse(res, personas, 'Personas obtenidas exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtener persona por ID
   * GET /api/personas/:id
   */
  static async getById(req, res, next) {
    try {
      const { id } = req.params;

      const persona = await Persona.findById(id);

      if (!persona) {
        return errorResponse(res, 'Persona no encontrada', 404);
      }

      return successResponse(res, persona, 'Persona encontrada', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Crear nueva persona
   * POST /api/personas
   */
  static async create(req, res, next) {
    try {
      const { nombre, apellido, identificacion, direccion, telefono, genero, municipio, cargo } = req.body;

      // Validar campos requeridos
      if (!nombre || !apellido || !identificacion || !genero || !municipio || !cargo) {
        return errorResponse(res, 'Faltan campos requeridos', 400);
      }

      // Verificar si ya existe una persona con esa identificación
      const personaExistente = await Persona.findByIdentificacion(identificacion);
      if (personaExistente) {
        return errorResponse(res, 'Ya existe una persona con esa identificación', 409);
      }

      const personaId = await Persona.create(req.body);
      const nuevaPersona = await Persona.findById(personaId);

      return successResponse(res, nuevaPersona, 'Persona creada exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Actualizar persona
   * PUT /api/personas/:id
   */
  static async update(req, res, next) {
    try {
      const { id } = req.params;
      const { nombre, apellido, identificacion, direccion, telefono, genero, municipio, cargo, estado } = req.body;

      // Verificar que la persona existe
      const personaExistente = await Persona.findById(id);
      if (!personaExistente) {
        return errorResponse(res, 'Persona no encontrada', 404);
      }

      // Si se cambió la identificación, verificar que no exista otra persona con esa identificación
      if (identificacion && identificacion !== personaExistente.identificacion) {
        const otraPersona = await Persona.findByIdentificacion(identificacion);
        if (otraPersona && otraPersona.id_persona != id) {
          return errorResponse(res, 'Ya existe otra persona con esa identificación', 409);
        }
      }

      const actualizado = await Persona.update(id, req.body);

      if (!actualizado) {
        return errorResponse(res, 'No se pudo actualizar la persona', 500);
      }

      const personaActualizada = await Persona.findById(id);

      return successResponse(res, personaActualizada, 'Persona actualizada exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Eliminar persona (soft delete)
   * DELETE /api/personas/:id
   */
  static async delete(req, res, next) {
    try {
      const { id } = req.params;

      const persona = await Persona.findById(id);
      if (!persona) {
        return errorResponse(res, 'Persona no encontrada', 404);
      }

      await Persona.delete(id);

      return successResponse(res, null, 'Persona eliminada exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtener personas por cargo
   * GET /api/personas/cargo/:cargo
   */
  static async getByCargo(req, res, next) {
    try {
      const { cargo } = req.params;

      const personas = await Persona.findByCargo(cargo);

      return successResponse(res, personas, `${cargo}s obtenidos exitosamente`, 200);
    } catch (error) {
      next(error);
    }
  }

}

module.exports = PersonaController;