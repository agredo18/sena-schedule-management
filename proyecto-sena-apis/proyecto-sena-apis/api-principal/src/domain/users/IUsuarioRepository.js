/**
 * Puerto (Interfaz) — IUsuarioRepository
 * Define el contrato que todo adaptador de repositorio debe cumplir.
 * En JS no hay interfaces nativas, usamos una clase abstracta.
 */
class IUsuarioRepository {
  /** @returns {Promise<Usuario[]>} */
  async findAll() { throw new Error('Not implemented'); }

  /** @param {number} id @returns {Promise<Usuario|null>} */
  async findById(id) { throw new Error('Not implemented'); }

  /** @param {object} data @returns {Promise<number>} insertId */
  async create(data) { throw new Error('Not implemented'); }

  /** @param {number} id @param {object} data @returns {Promise<boolean>} */
  async update(id, data) { throw new Error('Not implemented'); }

  /** @param {number} id @returns {Promise<boolean>} */
  async delete(id) { throw new Error('Not implemented'); }
}

module.exports = IUsuarioRepository;
