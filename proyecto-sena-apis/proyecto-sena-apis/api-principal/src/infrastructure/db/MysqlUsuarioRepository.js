/**
 * INFRASTRUCTURE LAYER — MySQL Adapter para Usuario
 * Implementa IUsuarioRepository usando el pool existente de MySQL
 */
const { pool } = require('../../config/database');
const IUsuarioRepository = require('../../domain/users/IUsuarioRepository');

class MysqlUsuarioRepository extends IUsuarioRepository {
  async findAll() {
    const [rows] = await pool.query(`
      SELECT
        u.*,
        CONCAT(p.nombre, ' ', p.apellido) AS persona_nombre,
        p.cargo,
        a.nombre AS aplicativo_nombre
      FROM usuarios u
      INNER JOIN personas p ON u.persona = p.id_persona
      INNER JOIN aplicativos a ON u.aplicativo_numerico = a.id_aplicativo
      ORDER BY p.apellido, p.nombre
    `);
    return rows;
  }

  async findById(id) {
    const [rows] = await pool.query(`
      SELECT
        u.*,
        CONCAT(p.nombre, ' ', p.apellido) AS persona_nombre,
        p.cargo,
        a.nombre AS aplicativo_nombre
      FROM usuarios u
      INNER JOIN personas p ON u.persona = p.id_persona
      INNER JOIN aplicativos a ON u.aplicativo_numerico = a.id_aplicativo
      WHERE u.id_usuario = ?
    `, [id]);
    return rows[0] || null;
  }

  async create({ persona, aplicativo_numerico, estado }) {
    const [result] = await pool.query(
      'INSERT INTO usuarios (persona, aplicativo_numerico, estado) VALUES (?, ?, ?)',
      [persona, aplicativo_numerico, estado || 'activo']
    );
    return result.insertId;
  }

  async update(id, { persona, aplicativo_numerico, estado }) {
    const [result] = await pool.query(
      'UPDATE usuarios SET persona = ?, aplicativo_numerico = ?, estado = ? WHERE id_usuario = ?',
      [persona, aplicativo_numerico, estado, id]
    );
    return result.affectedRows > 0;
  }

  async delete(id) {
    const [result] = await pool.query(
      "UPDATE usuarios SET estado = 'inactivo' WHERE id_usuario = ?",
      [id]
    );
    return result.affectedRows > 0;
  }
}

module.exports = MysqlUsuarioRepository;
