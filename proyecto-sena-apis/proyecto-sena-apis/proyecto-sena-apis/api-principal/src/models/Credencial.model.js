const { pool } = require('../config/database');

class Credencial {
  
  /**
   * Buscar credencial por login
   */
  static async findByLogin(login) {
    try {
      const [rows] = await pool.query(
        `SELECT 
          c.id_credencial,
          c.login,
          c.password,
          c.rol,
          c.usuario,
          r.nombre as rol_nombre,
          u.persona,
          p.nombre,
          p.apellido,
          p.cargo
        FROM credenciales c
        INNER JOIN roles r ON c.rol = r.id_rol
        INNER JOIN usuarios u ON c.usuario = u.id_usuario
        INNER JOIN personas p ON u.persona = p.id_persona
        WHERE c.login = ? AND u.estado = 'activo'`,
        [login]
      );
      
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Buscar credencial por ID
   */
  static async findById(id) {
    try {
      const [rows] = await pool.query(
        `SELECT 
          c.*,
          r.nombre as rol_nombre,
          u.persona
        FROM credenciales c
        INNER JOIN roles r ON c.rol = r.id_rol
        INNER JOIN usuarios u ON c.usuario = u.id_usuario
        WHERE c.id_credencial = ?`,
        [id]
      );
      
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Crear nueva credencial
   */
  static async create(credencialData) {
    try {
      const { login, password, rol, usuario } = credencialData;
      
      const [result] = await pool.query(
        'INSERT INTO credenciales (login, password, rol, usuario) VALUES (?, ?, ?, ?)',
        [login, password, rol, usuario]
      );
      
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Actualizar contraseña
   */
  static async updatePassword(id, newPassword) {
    try {
      const [result] = await pool.query(
        'UPDATE credenciales SET password = ? WHERE id_credencial = ?',
        [newPassword, id]
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = Credencial;