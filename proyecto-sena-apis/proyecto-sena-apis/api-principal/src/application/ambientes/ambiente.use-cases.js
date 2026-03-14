/**
 * APPLICATION LAYER — Casos de uso para Ambientes
 */
const Ambiente = require('../../domain/ambientes/Ambiente.entity');

class GetAllAmbientesUseCase {
  constructor(ambienteRepository) { this.repo = ambienteRepository; }
  async execute(filters = {}) {
    const rows = await this.repo.findAll(filters);
    return rows.map(r => new Ambiente(r));
  }
}

class GetAmbienteByIdUseCase {
  constructor(ambienteRepository) { this.repo = ambienteRepository; }
  async execute(id) {
    const row = await this.repo.findById(id);
    if (!row) throw new Error(`Ambiente con id ${id} no encontrado`);
    return new Ambiente(row);
  }
}

class GetAmbientesBySedeUseCase {
  constructor(ambienteRepository) { this.repo = ambienteRepository; }
  async execute(sedeId) {
    const rows = await this.repo.findBySede(sedeId);
    return rows.map(r => new Ambiente(r));
  }
}

class CreateAmbienteUseCase {
  constructor(ambienteRepository) { this.repo = ambienteRepository; }
  async execute(data) {
    const { nombre, municipio, sede } = data;
    if (!nombre || !municipio || !sede) throw new Error('nombre, municipio y sede son requeridos');
    const id = await this.repo.create({ nombre, municipio, sede });
    return this.repo.findById(id);
  }
}

class UpdateAmbienteUseCase {
  constructor(ambienteRepository) { this.repo = ambienteRepository; }
  async execute(id, data) {
    const updated = await this.repo.update(id, data);
    if (!updated) throw new Error(`Ambiente con id ${id} no encontrado`);
    return this.repo.findById(id);
  }
}

class DeleteAmbienteUseCase {
  constructor(ambienteRepository) { this.repo = ambienteRepository; }
  async execute(id) {
    const deleted = await this.repo.delete(id);
    if (!deleted) throw new Error(`Ambiente con id ${id} no encontrado`);
    return { message: 'Ambiente eliminado correctamente' };
  }
}

module.exports = {
  GetAllAmbientesUseCase,
  GetAmbienteByIdUseCase,
  GetAmbientesBySedeUseCase,
  CreateAmbienteUseCase,
  UpdateAmbienteUseCase,
  DeleteAmbienteUseCase,
};
