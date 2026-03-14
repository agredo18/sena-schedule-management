const { pool } = require('../config/database');

class CentroFormacion {
  
  static async findAll() {
    try {
      const [rows] = await pool.query('SELECT * FROM centro_formacion ORDER BY nombre');
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async findById(id) {
    try {
      const [rows] = await pool.query('SELECT * FROM centro_formacion WHERE id_centro = ?', [id]);
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  static async create(centroData) {
    try {
      const { nombre } = centroData;
      const [result] = await pool.query('INSERT INTO centro_formacion (nombre) VALUES (?)', [nombre]);
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  static async update(id, centroData) {
    try {
      const { nombre } = centroData;
      const [result] = await pool.query('UPDATE centro_formacion SET nombre = ? WHERE id_centro = ?', [nombre, id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.query('DELETE FROM centro_formacion WHERE id_centro = ?', [id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async getSedes(id) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM sedes WHERE centro_formacion_numerico = ? ORDER BY nombre',
        [id]
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = CentroFormacion;