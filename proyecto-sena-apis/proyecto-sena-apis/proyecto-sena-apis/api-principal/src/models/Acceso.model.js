const { pool } = require('../config/database');

class Acceso {
  

  static async registrarAcceso(token, usuarioId) {
    try {
      const [result] = await pool.query(
        'INSERT INTO accesos (token, usuario, estado) VALUES (?, ?, ?)',
        [token, usuarioId, 'activo']
      );
      
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Cerrar sesión (marcar token como inactivo)
   */
  static async cerrarSesion(token) {
    try {
      const [result] = await pool.query(
        'UPDATE accesos SET estado = ?, fecha_salida = NOW() WHERE token = ? AND estado = ?',
        ['inactivo', token, 'activo']
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Verificar si un token está activo
   */
  static async verificarToken(token) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM accesos WHERE token = ? AND estado = ?',
        [token, 'activo']
      );
      
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Marcar tokens expirados
   */
  static async marcarTokensExpirados() {
    try {
      const [result] = await pool.query(
        `UPDATE accesos 
         SET estado = 'expirado' 
         WHERE estado = 'activo' 
         AND fecha_creacion < DATE_SUB(NOW(), INTERVAL 24 HOUR)`
      );
      
      return result.affectedRows;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = Acceso;