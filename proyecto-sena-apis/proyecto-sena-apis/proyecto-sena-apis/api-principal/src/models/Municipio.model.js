const { pool } = require('../config/database');

class Municipio {
  
  static async findAll(filters = {}) {
    try {
      let query = `
        SELECT 
          m.*,
          d.nombre as departamento_nombre
        FROM municipios m
        INNER JOIN departamentos d ON m.departamento_numerico = d.id_departamento
        WHERE 1=1
      `;
      
      const params = [];

      if (filters.departamento) {
        query += ' AND m.departamento_numerico = ?';
        params.push(filters.departamento);
      }

      query += ' ORDER BY d.nombre, m.nombre';

      const [rows] = await pool.query(query, params);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async findById(id) {
    try {
      const [rows] = await pool.query(
        `SELECT 
          m.*,
          d.nombre as departamento_nombre
        FROM municipios m
        INNER JOIN departamentos d ON m.departamento_numerico = d.id_departamento
        WHERE m.id_municipio = ?`,
        [id]
      );
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  static async create(municipioData) {
    try {
      const { nombre, departamento_numerico } = municipioData;
      const [result] = await pool.query(
        'INSERT INTO municipios (nombre, departamento_numerico) VALUES (?, ?)',
        [nombre, departamento_numerico]
      );
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  static async update(id, municipioData) {
    try {
      const { nombre, departamento_numerico } = municipioData;
      const [result] = await pool.query(
        'UPDATE municipios SET nombre = ?, departamento_numerico = ? WHERE id_municipio = ?',
        [nombre, departamento_numerico, id]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.query('DELETE FROM municipios WHERE id_municipio = ?', [id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = Municipio;