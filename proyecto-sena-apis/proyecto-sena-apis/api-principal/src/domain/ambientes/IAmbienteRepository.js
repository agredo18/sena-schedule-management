/**
 * Puerto (Interfaz) — IAmbienteRepository
 */
class IAmbienteRepository {
  async findAll(filters = {}) { throw new Error('Not implemented'); }
  async findById(id) { throw new Error('Not implemented'); }
  async findBySede(sedeId) { throw new Error('Not implemented'); }
  async create(data) { throw new Error('Not implemented'); }
  async update(id, data) { throw new Error('Not implemented'); }
  async delete(id) { throw new Error('Not implemented'); }
}

module.exports = IAmbienteRepository;
