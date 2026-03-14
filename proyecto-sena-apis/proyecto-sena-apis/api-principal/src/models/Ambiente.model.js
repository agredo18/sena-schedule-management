const { pool } = require('../config/database');

class Ambiente {
  
  /**
   * Obtener todos los ambientes
   */
  static async findAll(filters = {}) {
    try {
      let query = `
        SELECT 
          a.*,
          m.nombre as municipio_nombre,
          d.nombre as departamento_nombre,
          s.nombre as sede_nombre,
          cf.nombre as centro_formacion_nombre
        FROM ambientes a
        INNER JOIN municipios m ON a.municipio = m.id_municipio
        INNER JOIN departamentos d ON m.departamento_numerico = d.id_departamento
        INNER JOIN sedes s ON a.sede = s.id_sede
        INNER JOIN centro_formacion cf ON s.centro_formacion_numerico = cf.id_centro
        WHERE 1=1
      `;
      
      const params = [];

      // Filtros opcionales
      if (filters.sede) {
        query += ' AND a.sede = ?';
        params.push(filters.sede);
      }

      if (filters.municipio) {
        query += ' AND a.municipio = ?';
        params.push(filters.municipio);
      }

      query += ' ORDER BY s.nombre, a.nombre';

      const [rows] = await pool.query(query, params);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener ambiente por ID
   */
  static async findById(id) {
    try {
      const [rows] = await pool.query(
        `SELECT 
          a.*,
          m.nombre as municipio_nombre,
          d.nombre as departamento_nombre,
          s.nombre as sede_nombre,
          cf.nombre as centro_formacion_nombre
        FROM ambientes a
        INNER JOIN municipios m ON a.municipio = m.id_municipio
        INNER JOIN departamentos d ON m.departamento_numerico = d.id_departamento
        INNER JOIN sedes s ON a.sede = s.id_sede
        INNER JOIN centro_formacion cf ON s.centro_formacion_numerico = cf.id_centro
        WHERE a.id_ambiente = ?`,
        [id]
      );
      
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Crear nuevo ambiente
   */
  static async create(ambienteData) {
    try {
      const { nombre, municipio, sede } = ambienteData;
      
      const [result] = await pool.query(
        `INSERT INTO ambientes (nombre, municipio, sede) VALUES (?, ?, ?)`,
        [nombre, municipio, sede]
      );
      
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Actualizar ambiente
   */
  static async update(id, ambienteData) {
    try {
      const { nombre, municipio, sede } = ambienteData;
      
      const [result] = await pool.query(
        `UPDATE ambientes SET nombre = ?, municipio = ?, sede = ? WHERE id_ambiente = ?`,
        [nombre, municipio, sede, id]
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Eliminar ambiente
   */
  static async delete(id) {
    try {
      const [result] = await pool.query(
        'DELETE FROM ambientes WHERE id_ambiente = ?',
        [id]
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener ambientes por sede
   */
  static async findBySede(sedeId) {
    try {
      const [rows] = await pool.query(
        `SELECT 
          a.*,
          m.nombre as municipio_nombre
        FROM ambientes a
        INNER JOIN municipios m ON a.municipio = m.id_municipio
        WHERE a.sede = ?
        ORDER BY a.nombre`,
        [sedeId]
      );
      
      return rows;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = Ambiente;