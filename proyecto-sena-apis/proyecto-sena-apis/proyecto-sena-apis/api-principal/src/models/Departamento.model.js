const { pool } = require('../config/database');

class Departamento {
  
  static async findAll() {
    try {
      const [rows] = await pool.query('SELECT * FROM departamentos ORDER BY nombre');
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async findById(id) {
    try {
      const [rows] = await pool.query('SELECT * FROM departamentos WHERE id_departamento = ?', [id]);
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  static async create(departamentoData) {
    try {
      const { nombre } = departamentoData;
      const [result] = await pool.query('INSERT INTO departamentos (nombre) VALUES (?)', [nombre]);
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  static async update(id, departamentoData) {
    try {
      const { nombre } = departamentoData;
      const [result] = await pool.query('UPDATE departamentos SET nombre = ? WHERE id_departamento = ?', [nombre, id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.query('DELETE FROM departamentos WHERE id_departamento = ?', [id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async getMunicipios(id) {
    try {
      const [rows] = await pool.query('SELECT * FROM municipios WHERE departamento_numerico = ? ORDER BY nombre', [id]);
      return rows;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = Departamento;