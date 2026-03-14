const { pool } = require('../config/database');

class Aplicativo {
  
  static async findAll() {
    try {
      const [rows] = await pool.query('SELECT * FROM aplicativos ORDER BY nombre');
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async findById(id) {
    try {
      const [rows] = await pool.query('SELECT * FROM aplicativos WHERE id_aplicativo = ?', [id]);
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  static async findByNombre(nombre) {
    try {
      const [rows] = await pool.query('SELECT * FROM aplicativos WHERE nombre = ?', [nombre]);
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  static async create(aplicativoData) {
    try {
      const { nombre } = aplicativoData;
      const [result] = await pool.query('INSERT INTO aplicativos (nombre) VALUES (?)', [nombre]);
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  static async update(id, aplicativoData) {
    try {
      const { nombre } = aplicativoData;
      const [result] = await pool.query('UPDATE aplicativos SET nombre = ? WHERE id_aplicativo = ?', [nombre, id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.query('DELETE FROM aplicativos WHERE id_aplicativo = ?', [id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async getModulos(id) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM modulos WHERE aplicativo = ? ORDER BY modulo',
        [id]
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getRoles(id) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM roles WHERE aplicativo_numerico = ? ORDER BY nombre',
        [id]
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getUsuarios(id) {
    try {
      const [rows] = await pool.query(
        `SELECT 
          u.*,
          CONCAT(p.nombre, ' ', p.apellido) as persona_nombre,
          p.cargo
        FROM usuarios u
        INNER JOIN personas p ON u.persona = p.id_persona
        WHERE u.aplicativo_numerico = ? AND u.estado = 'activo'
        ORDER BY p.apellido, p.nombre`,
        [id]
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = Aplicativo;