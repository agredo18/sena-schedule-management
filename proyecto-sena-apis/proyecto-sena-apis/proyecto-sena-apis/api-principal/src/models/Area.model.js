const { pool } = require('../config/database');

class Area {
  
  static async findAll(filters = {}) {
    try {
      let query = `
        SELECT 
          a.*,
          s.nombre as sede_nombre,
          cf.nombre as centro_formacion_nombre
        FROM areas a
        INNER JOIN sedes s ON a.sede = s.id_sede
        INNER JOIN centro_formacion cf ON s.centro_formacion_numerico = cf.id_centro
        WHERE 1=1
      `;
      
      const params = [];

      if (filters.sede) {
        query += ' AND a.sede = ?';
        params.push(filters.sede);
      }

      query += ' ORDER BY s.nombre, a.nombre';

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
          a.*,
          s.nombre as sede_nombre,
          cf.nombre as centro_formacion_nombre
        FROM areas a
        INNER JOIN sedes s ON a.sede = s.id_sede
        INNER JOIN centro_formacion cf ON s.centro_formacion_numerico = cf.id_centro
        WHERE a.id_area = ?`,
        [id]
      );
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  static async create(areaData) {
    try {
      const { nombre, sede } = areaData;
      const [result] = await pool.query('INSERT INTO areas (nombre, sede) VALUES (?, ?)', [nombre, sede]);
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  static async update(id, areaData) {
    try {
      const { nombre, sede } = areaData;
      const [result] = await pool.query('UPDATE areas SET nombre = ?, sede = ? WHERE id_area = ?', [nombre, sede, id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.query('DELETE FROM areas WHERE id_area = ?', [id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = Area;