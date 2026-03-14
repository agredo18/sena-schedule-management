const { pool } = require('../config/database');

class Sede {
  
  static async findAll(filters = {}) {
    try {
      let query = `
        SELECT 
          s.*,
          cf.nombre as centro_formacion_nombre
        FROM sedes s
        INNER JOIN centro_formacion cf ON s.centro_formacion_numerico = cf.id_centro
        WHERE 1=1
      `;
      
      const params = [];

      if (filters.centro) {
        query += ' AND s.centro_formacion_numerico = ?';
        params.push(filters.centro);
      }

      query += ' ORDER BY cf.nombre, s.nombre';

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
          cf.nombre as centro_formacion_nombre
        FROM sedes s
        INNER JOIN centro_formacion cf ON s.centro_formacion_numerico = cf.id_centro
        WHERE s.id_sede = ?`,
        [id]
      );
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  static async create(sedeData) {
    try {
      const { nombre, centro_formacion_numerico } = sedeData;
      const [result] = await pool.query(
        'INSERT INTO sedes (nombre, centro_formacion_numerico) VALUES (?, ?)',
        [nombre, centro_formacion_numerico]
      );
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  static async update(id, sedeData) {
    try {
      const { nombre, centro_formacion_numerico } = sedeData;
      const [result] = await pool.query(
        'UPDATE sedes SET nombre = ?, centro_formacion_numerico = ? WHERE id_sede = ?',
        [nombre, centro_formacion_numerico, id]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.query('DELETE FROM sedes WHERE id_sede = ?', [id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async getAreas(id) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM areas WHERE sede = ? ORDER BY nombre',
        [id]
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = Sede;