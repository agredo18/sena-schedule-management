/**
 * INFRASTRUCTURE LAYER — Controlador HTTP para Ambientes
 * Conecta rutas Express con los casos de uso de la capa de aplicación
 */
const {
  GetAllAmbientesUseCase,
  GetAmbienteByIdUseCase,
  GetAmbientesBySedeUseCase,
  CreateAmbienteUseCase,
  UpdateAmbienteUseCase,
  DeleteAmbienteUseCase,
} = require('../../application/ambientes/ambiente.use-cases');
const MysqlAmbienteRepository = require('../db/MysqlAmbienteRepository');

// Instanciar repositorio y casos de uso (Composición manual / poor-man DI)
const repo = new MysqlAmbienteRepository();
const getAll    = new GetAllAmbientesUseCase(repo);
const getById   = new GetAmbienteByIdUseCase(repo);
const getBySede = new GetAmbientesBySedeUseCase(repo);
const create    = new CreateAmbienteUseCase(repo);
const update    = new UpdateAmbienteUseCase(repo);
const remove    = new DeleteAmbienteUseCase(repo);

const AmbienteController = {
  async findAll(req, res, next) {
    try {
      const ambientes = await getAll.execute(req.query);
      res.json({ success: true, data: ambientes, total: ambientes.length });
    } catch (err) { next(err); }
  },

  async findById(req, res, next) {
    try {
      const ambiente = await getById.execute(Number(req.params.id));
      res.json({ success: true, data: ambiente });
    } catch (err) {
      if (err.message.includes('no encontrado')) return res.status(404).json({ success: false, message: err.message });
      next(err);
    }
  },

  async findBySede(req, res, next) {
    try {
      const ambientes = await getBySede.execute(Number(req.params.sedeId));
      res.json({ success: true, data: ambientes });
    } catch (err) { next(err); }
  },

  async create(req, res, next) {
    try {
      const ambiente = await create.execute(req.body);
      res.status(201).json({ success: true, data: ambiente, message: 'Ambiente creado exitosamente' });
    } catch (err) {
      if (err.message.includes('requeridos')) return res.status(400).json({ success: false, message: err.message });
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const ambiente = await update.execute(Number(req.params.id), req.body);
      res.json({ success: true, data: ambiente, message: 'Ambiente actualizado exitosamente' });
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

module.exports = AmbienteController;
