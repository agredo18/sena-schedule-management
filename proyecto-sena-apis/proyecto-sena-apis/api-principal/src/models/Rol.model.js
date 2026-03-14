const { pool } = require('../config/database');

class Rol {
  
  static async findAll() {
    try {
      const [rows] = await pool.query(
        `SELECT 
          r.*,
          a.nombre as aplicativo_nombre
        FROM roles r
        INNER JOIN aplicativos a ON r.aplicativo_numerico = a.id_aplicativo
        ORDER BY a.nombre, r.nombre`
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async findById(id) {
    try {
      const [rows] = await pool.query(
        `SELECT 
          r.*,
          a.nombre as aplicativo_nombre
        FROM roles r
        INNER JOIN aplicativos a ON r.aplicativo_numerico = a.id_aplicativo
        WHERE r.id_rol = ?`,
        [id]
      );
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  static async create(rolData) {
    try {
      const { nombre, aplicativo_numerico } = rolData;
      const [result] = await pool.query(
        'INSERT INTO roles (nombre, aplicativo_numerico) VALUES (?, ?)',
        [nombre, aplicativo_numerico]
      );
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  static async update(id, rolData) {
    try {
      const { nombre, aplicativo_numerico } = rolData;
      const [result] = await pool.query(
        'UPDATE roles SET nombre = ?, aplicativo_numerico = ? WHERE id_rol = ?',
        [nombre, aplicativo_numerico, id]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.query('DELETE FROM roles WHERE id_rol = ?', [id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = Rol;