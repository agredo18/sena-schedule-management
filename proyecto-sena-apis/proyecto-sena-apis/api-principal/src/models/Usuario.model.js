const { pool } = require('../config/database');

class Usuario {
  
  static async findAll() {
    try {
      const [rows] = await pool.query(
        `SELECT 
          u.*,
          CONCAT(p.nombre, ' ', p.apellido) as persona_nombre,
          p.cargo,
          a.nombre as aplicativo_nombre
        FROM usuarios u
        INNER JOIN personas p ON u.persona = p.id_persona
        INNER JOIN aplicativos a ON u.aplicativo_numerico = a.id_aplicativo
        ORDER BY p.apellido, p.nombre`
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
          u.*,
          CONCAT(p.nombre, ' ', p.apellido) as persona_nombre,
          p.cargo,
          a.nombre as aplicativo_nombre
        FROM usuarios u
        INNER JOIN personas p ON u.persona = p.id_persona
        INNER JOIN aplicativos a ON u.aplicativo_numerico = a.id_aplicativo
        WHERE u.id_usuario = ?`,
        [id]
      );
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  static async create(usuarioData) {
    try {
      const { persona, aplicativo_numerico, estado } = usuarioData;
      const [result] = await pool.query(
        'INSERT INTO usuarios (persona, aplicativo_numerico, estado) VALUES (?, ?, ?)',
        [persona, aplicativo_numerico, estado || 'activo']
      );
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  static async update(id, usuarioData) {
    try {
      const { persona, aplicativo_numerico, estado } = usuarioData;
      const [result] = await pool.query(
        'UPDATE usuarios SET persona = ?, aplicativo_numerico = ?, estado = ? WHERE id_usuario = ?',
        [persona, aplicativo_numerico, estado, id]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.query(
        'UPDATE usuarios SET estado = ? WHERE id_usuario = ?',
        ['inactivo', id]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = Usuario;