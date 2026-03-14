/**
 * INFRASTRUCTURE LAYER — Controlador HTTP para Usuarios
 */
const {
  GetAllUsuariosUseCase,
  GetUsuarioByIdUseCase,
  CreateUsuarioUseCase,
  UpdateUsuarioUseCase,
  DeleteUsuarioUseCase,
} = require('../../application/usuarios/usuario.use-cases');
const MysqlUsuarioRepository = require('../db/MysqlUsuarioRepository');

const repo    = new MysqlUsuarioRepository();
const getAll  = new GetAllUsuariosUseCase(repo);
const getById = new GetUsuarioByIdUseCase(repo);
const create  = new CreateUsuarioUseCase(repo);
const update  = new UpdateUsuarioUseCase(repo);
const remove  = new DeleteUsuarioUseCase(repo);

const UsuarioController = {
  async findAll(req, res, next) {
    try {
      const users = await getAll.execute();
      res.json({ success: true, data: users, total: users.length });
    } catch (err) { next(err); }
  },

  async findById(req, res, next) {
    try {
      const user = await getById.execute(Number(req.params.id));
      res.json({ success: true, data: user });
    } catch (err) {
      if (err.message.includes('no encontrado')) return res.status(404).json({ success: false, message: err.message });
      next(err);
    }
  },

  async create(req, res, next) {
    try {
      const user = await create.execute(req.body);
      res.status(201).json({ success: true, data: user, message: 'Usuario creado exitosamente' });
    } catch (err) {
      if (err.message.includes('requeridos')) return res.status(400).json({ success: false, message: err.message });
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const user = await update.execute(Number(req.params.id), req.body);
      res.json({ success: true, data: user, message: 'Usuario actualizado exitosamente' });
    } catch (err) {
      if (err.message.includes('no encontrado')) return res.status(404).json({ success: false, message: err.message });
      next(err);
    }
  },

  async delete(req, res, next) {
    try {
      const result = await remove.execute(Number(req.params.id));
      res.json({ success: true, message: result.message });
    } catch (err) {
      if (err.message.includes('no encontrado')) return res.status(404).json({ success: false, message: err.message });
      next(err);
    }
  },
};

module.exports = UsuarioController;
