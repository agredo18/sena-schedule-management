const Usuario = require('../models/Usuario.model');
const { successResponse, errorResponse } = require('../utils/response.util');

class UsuarioController {

  static async getAll(req, res, next) {
    try {
      const usuarios = await Usuario.findAll();
      return successResponse(res, usuarios, 'Usuarios obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const { id } = req.params;
      const usuario = await Usuario.findById(id);

      if (!usuario) {
        return errorResponse(res, 'Usuario no encontrado', 404);
      }

      return successResponse(res, usuario, 'Usuario encontrado', 200);
    } catch (error) {
      next(error);
    }
  }

  static async create(req, res, next) {
    try {
      const { persona, aplicativo_numerico } = req.body;

      if (!persona || !aplicativo_numerico) {
        return errorResponse(res, 'Persona y aplicativo son requeridos', 400);
      }

      const usuarioId = await Usuario.create(req.body);
      const nuevoUsuario = await Usuario.findById(usuarioId);

      return successResponse(res, nuevoUsuario, 'Usuario creado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const { id } = req.params;

      const usuarioExistente = await Usuario.findById(id);
      if (!usuarioExistente) {
        return errorResponse(res, 'Usuario no encontrado', 404);
      }

      await Usuario.update(id, req.body);
      const usuarioActualizado = await Usuario.findById(id);

      return successResponse(res, usuarioActualizado, 'Usuario actualizado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      const { id } = req.params;

      const usuario = await Usuario.findById(id);
      if (!usuario) {
        return errorResponse(res, 'Usuario no encontrado', 404);
      }

      await Usuario.delete(id);
      return successResponse(res, null, 'Usuario desactivado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

}

module.exports = UsuarioController;