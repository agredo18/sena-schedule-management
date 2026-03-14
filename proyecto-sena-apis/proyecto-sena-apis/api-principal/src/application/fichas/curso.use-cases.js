/**
 * APPLICATION LAYER — Casos de uso para Cursos (Fichas)
 */
const Curso = require('../../domain/fichas/Curso.entity');

class GetAllCursosUseCase {
  constructor(cursoRepository) { this.repo = cursoRepository; }
  async execute(filters = {}) {
    const rows = await this.repo.findAll(filters);
    return rows.map(r => new Curso(r));
  }
}

class GetCursoByIdUseCase {
  constructor(cursoRepository) { this.repo = cursoRepository; }
  async execute(id) {
    const row = await this.repo.findById(id);
    if (!row) throw new Error(`Curso con id ${id} no encontrado`);
    return new Curso(row);
  }
}

class GetCursosByLiderUseCase {
  constructor(cursoRepository) { this.repo = cursoRepository; }
  async execute(personaId) {
    const rows = await this.repo.findByLider(personaId);
    return rows.map(r => new Curso(r));
  }
}

class CreateCursoUseCase {
  constructor(cursoRepository) { this.repo = cursoRepository; }
  async execute(data) {
    const { codigo, fecha_inicio, fecha_fin, area, programa } = data;
    if (!codigo || !fecha_inicio || !fecha_fin || !area || !programa) {
      throw new Error('Campos requeridos: codigo, fecha_inicio, fecha_fin, area, programa');
    }
    const id = await this.repo.create(data);
    return this.repo.findById(id);
  }
}

class UpdateCursoUseCase {
  constructor(cursoRepository) { this.repo = cursoRepository; }
  async execute(id, data) {
    const updated = await this.repo.update(id, data);
    if (!updated) throw new Error(`Curso con id ${id} no encontrado`);
    return this.repo.findById(id);
  }
}

class DeleteCursoUseCase {
  constructor(cursoRepository) { this.repo = cursoRepository; }
  async execute(id) {
    const deleted = await this.repo.delete(id);
    if (!deleted) throw new Error(`Curso con id ${id} no encontrado`);
    return { message: 'Curso eliminado correctamente' };
  }
}

module.exports = {
  GetAllCursosUseCase,
  GetCursoByIdUseCase,
  GetCursosByLiderUseCase,
  CreateCursoUseCase,
  UpdateCursoUseCase,
  DeleteCursoUseCase,
};
