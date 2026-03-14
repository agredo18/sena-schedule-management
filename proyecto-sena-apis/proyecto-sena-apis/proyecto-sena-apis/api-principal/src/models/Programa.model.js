const { pool } = require('../config/database');

class Programa {
  
  /**
   * Obtener todos los programas
   */
  static async findAll(filters = {}) {
    try {
      let query = 'SELECT * FROM programas WHERE 1=1';
      const params = [];

      if (filters.tipo) {
        query += ' AND tipo = ?';
        params.push(filters.tipo);
      }

      query += ' ORDER BY nombre';

      const [rows] = await pool.query(query, params);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener programa por ID
   */
  static async findById(id) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM programas WHERE id_programa = ?',
        [id]
      );
      
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Crear nuevo programa
   */
  static async create(programaData) {
    try {
      const { nombre, tipo } = programaData;
      
      const [result] = await pool.query(
        'INSERT INTO programas (nombre, tipo) VALUES (?, ?)',
        [nombre, tipo]
      );
      
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Actualizar programa
   */
  static async update(id, programaData) {
    try {
      const { nombre, tipo } = programaData;
      
      const [result] = await pool.query(
        'UPDATE programas SET nombre = ?, tipo = ? WHERE id_programa = ?',
        [nombre, tipo, id]
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Eliminar programa
   */
  static async delete(id) {
    try {
      const [result] = await pool.query(
        'DELETE FROM programas WHERE id_programa = ?',
        [id]
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener cursos de un programa
   */
  static async getCursos(id) {
    try {
      const [rows] = await pool.query(
        `SELECT 
          c.*,
          a.nombre as area_nombre
        FROM cursos c
        INNER JOIN areas a ON c.area = a.id_area
        WHERE c.programa = ?
        ORDER BY c.fecha_inicio DESC`,
        [id]
      );
      
      return rows;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = Programa;