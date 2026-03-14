/**
 * INFRASTRUCTURE LAYER — MySQL Adapter para Ambiente
 */
const { pool } = require('../../config/database');
const IAmbienteRepository = require('../../domain/ambientes/IAmbienteRepository');

class MysqlAmbienteRepository extends IAmbienteRepository {
  async findAll(filters = {}) {
    let query = `
      SELECT
        a.*,
        m.nombre AS municipio_nombre,
        d.nombre AS departamento_nombre,
        s.nombre AS sede_nombre,
        cf.nombre AS centro_formacion_nombre
      FROM ambientes a
      INNER JOIN municipios m ON a.municipio = m.id_municipio
      INNER JOIN departamentos d ON m.departamento_numerico = d.id_departamento
      INNER JOIN sedes s ON a.sede = s.id_sede
      INNER JOIN centro_formacion cf ON s.centro_formacion_numerico = cf.id_centro
      WHERE 1=1
    `;
    const params = [];
    if (filters.sede)      { query += ' AND a.sede = ?';      params.push(filters.sede); }
    if (filters.municipio) { query += ' AND a.municipio = ?'; params.push(filters.municipio); }
    query += ' ORDER BY s.nombre, a.nombre';
    const [rows] = await pool.query(query, params);
    return rows;
  }

  async findById(id) {
    const [rows] = await pool.query(`
      SELECT
        a.*,
        m.nombre AS municipio_nombre,
        d.nombre AS departamento_nombre,
        s.nombre AS sede_nombre,
        cf.nombre AS centro_formacion_nombre
      FROM ambientes a
      INNER JOIN municipios m ON a.municipio = m.id_municipio
      INNER JOIN departamentos d ON m.departamento_numerico = d.id_departamento
      INNER JOIN sedes s ON a.sede = s.id_sede
      INNER JOIN centro_formacion cf ON s.centro_formacion_numerico = cf.id_centro
      WHERE a.id_ambiente = ?
    `, [id]);
    return rows[0] || null;
  }

  async findBySede(sedeId) {
    const [rows] = await pool.query(`
      SELECT a.*, m.nombre AS municipio_nombre
      FROM ambientes a
      INNER JOIN municipios m ON a.municipio = m.id_municipio
      WHERE a.sede = ? ORDER BY a.nombre
    `, [sedeId]);
    return rows;
  }

  async create({ nombre, municipio, sede }) {
    const [result] = await pool.query(
      'INSERT INTO ambientes (nombre, municipio, sede) VALUES (?, ?, ?)',
      [nombre, municipio, sede]
    );
    return result.insertId;
  }

  async update(id, { nombre, municipio, sede }) {
    const [result] = await pool.query(
      'UPDATE ambientes SET nombre = ?, municipio = ?, sede = ? WHERE id_ambiente = ?',
      [nombre, municipio, sede, id]
    );
    return result.affectedRows > 0;
  }

  async delete(id) {
    const [result] = await pool.query(
      'DELETE FROM ambientes WHERE id_ambiente = ?', [id]
    );
    return result.affectedRows > 0;
  }
}

module.exports = MysqlAmbienteRepository;
