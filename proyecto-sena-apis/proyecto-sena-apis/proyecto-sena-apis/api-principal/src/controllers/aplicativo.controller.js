const Aplicativo = require('../models/Aplicativo.model');
const { successResponse, errorResponse } = require('../utils/response.util');

class AplicativoController {

  static async getAll(req, res, next) {
    try {
      const aplicativos = await Aplicativo.findAll();
      return successResponse(res, aplicativos, 'Aplicativos obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const { id } = req.params;
      const aplicativo = await Aplicativo.findById(id);

      if (!aplicativo) {
        return errorResponse(res, 'Aplicativo no encontrado', 404);
      }

      return successResponse(res, aplicativo, 'Aplicativo encontrado', 200);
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

      // Verificar si ya existe
      const aplicativoExistente = await Aplicativo.findByNombre(nombre);
      if (aplicativoExistente) {
        return errorResponse(res, 'Ya existe un aplicativo con ese nombre', 409);
      }

      const aplicativoId = await Aplicativo.create(req.body);
      const nuevoAplicativo = await Aplicativo.findById(aplicativoId);

      return successResponse(res, nuevoAplicativo, 'Aplicativo creado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const { id } = req.params;

      const aplicativoExistente = await Aplicativo.findById(id);
      if (!aplicativoExistente) {
        return errorResponse(res, 'Aplicativo no encontrado', 404);
      }

      // Si se cambió el nombre, verificar que no exista otro con ese nombre
      if (req.body.nombre && req.body.nombre !== aplicativoExistente.nombre) {
        const otroAplicativo = await Aplicativo.findByNombre(req.body.nombre);
        if (otroAplicativo && otroAplicativo.id_aplicativo != id) {
          return errorResponse(res, 'Ya existe otro aplicativo con ese nombre', 409);
        }
      }

      await Aplicativo.update(id, req.body);
      const aplicativoActualizado = await Aplicativo.findById(id);

      return successResponse(res, aplicativoActualizado, 'Aplicativo actualizado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      const { id } = req.params;

      const aplicativo = await Aplicativo.findById(id);
      if (!aplicativo) {
        return errorResponse(res, 'Aplicativo no encontrado', 404);
      }

      await Aplicativo.delete(id);
      return successResponse(res, null, 'Aplicativo eliminado exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async getModulos(req, res, next) {
    try {
      const { id } = req.params;

      const aplicativo = await Aplicativo.findById(id);
      if (!aplicativo) {
        return errorResponse(res, 'Aplicativo no encontrado', 404);
      }

      const modulos = await Aplicativo.getModulos(id);

      return successResponse(res, {
        aplicativo,
        modulos,
        total: modulos.length
      }, 'Módulos obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async getRoles(req, res, next) {
    try {
      const { id } = req.params;

      const aplicativo = await Aplicativo.findById(id);
      if (!aplicativo) {
        return errorResponse(res, 'Aplicativo no encontrado', 404);
      }

      const roles = await Aplicativo.getRoles(id);

      return successResponse(res, {
        aplicativo,
        roles,
        total: roles.length
      }, 'Roles obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

  static async getUsuarios(req, res, next) {
    try {
      const { id } = req.params;

      const aplicativo = await Aplicativo.findById(id);
      if (!aplicativo) {
        return errorResponse(res, 'Aplicativo no encontrado', 404);
      }

      const usuarios = await Aplicativo.getUsuarios(id);

      return successResponse(res, {
        aplicativo,
        usuarios,
        total: usuarios.length
      }, 'Usuarios obtenidos exitosamente', 200);
    } catch (error) {
      next(error);
    }
  }

}

module.exports = AplicativoController;