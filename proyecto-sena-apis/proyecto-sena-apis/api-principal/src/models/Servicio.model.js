const { pool } = require('../config/database');

class Servicio {
  
  static async findAll(filters = {}) {
    try {
      let query = `
        SELECT 
          s.*,
          m.modulo as modulo_nombre,
          a.nombre as aplicativo_nombre
        FROM servicios s
        INNER JOIN modulos m ON s.modulo = m.id_modulo
        INNER JOIN aplicativos a ON m.aplicativo = a.id_aplicativo
        WHERE 1=1
      `;
      
      const params = [];

      if (filters.modulo) {
        query += ' AND s.modulo = ?';
        params.push(filters.modulo);
      }

      query += ' ORDER BY a.nombre, m.modulo, s.nombre';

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
          s.*,
          m.modulo as modulo_nombre,
          a.nombre as aplicativo_nombre
        FROM servicios s
        INNER JOIN modulos m ON s.modulo = m.id_modulo
        INNER JOIN aplicativos a ON m.aplicativo = a.id_aplicativo
        WHERE s.id_servicio = ?`,
        [id]
      );
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  static async create(servicioData) {
    try {
      const { nombre, url, modulo } = servicioData;
      const [result] = await pool.query(
        'INSERT INTO servicios (nombre, url, modulo) VALUES (?, ?, ?)',
        [nombre, url, modulo]
      );
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  static async update(id, servicioData) {
    try {
      const { nombre, url, modulo } = servicioData;
      const [result] = await pool.query(
        'UPDATE servicios SET nombre = ?, url = ?, modulo = ? WHERE id_servicio = ?',
        [nombre, url, modulo, id]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.query('DELETE FROM servicios WHERE id_servicio = ?', [id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = Servicio;