const { pool } = require('../config/database');

class Modulo {
  
  static async findAll(filters = {}) {
    try {
      let query = `
        SELECT 
          m.*,
          a.nombre as aplicativo_nombre
        FROM modulos m
        INNER JOIN aplicativos a ON m.aplicativo = a.id_aplicativo
        WHERE 1=1
      `;
      
      const params = [];

      if (filters.aplicativo) {
        query += ' AND m.aplicativo = ?';
        params.push(filters.aplicativo);
      }

      query += ' ORDER BY a.nombre, m.modulo';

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
          a.nombre as aplicativo_nombre
        FROM modulos m
        INNER JOIN aplicativos a ON m.aplicativo = a.id_aplicativo
        WHERE m.id_modulo = ?`,
        [id]
      );
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  static async create(moduloData) {
    try {
      const { aplicativo, modulo } = moduloData;
      const [result] = await pool.query(
        'INSERT INTO modulos (aplicativo, modulo) VALUES (?, ?)',
        [aplicativo, modulo]
      );
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  static async update(id, moduloData) {
    try {
      const { aplicativo, modulo } = moduloData;
      const [result] = await pool.query(
        'UPDATE modulos SET aplicativo = ?, modulo = ? WHERE id_modulo = ?',
        [aplicativo, modulo, id]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.query('DELETE FROM modulos WHERE id_modulo = ?', [id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async getServicios(id) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM servicios WHERE modulo = ? ORDER BY nombre',
        [id]
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = Modulo;