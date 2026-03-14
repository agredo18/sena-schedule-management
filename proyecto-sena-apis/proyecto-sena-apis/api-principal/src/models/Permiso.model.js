const { pool } = require('../config/database');

class Permiso {
  
  static async findAll(filters = {}) {
    try {
      let query = `
        SELECT 
          p.*,
          CONCAT(per.nombre, ' ', per.apellido) as persona_nombre,
          r.nombre as rol_nombre,
          s.nombre as servicio_nombre,
          s.url as servicio_url
        FROM permisos p
        INNER JOIN usuarios u ON p.usuario = u.id_usuario
        INNER JOIN personas per ON u.persona = per.id_persona
        INNER JOIN roles r ON p.rol = r.id_rol
        INNER JOIN servicios s ON p.servicio = s.id_servicio
        WHERE 1=1
      `;
      
      const params = [];

      if (filters.usuario) {
        query += ' AND p.usuario = ?';
        params.push(filters.usuario);
      }

      if (filters.rol) {
        query += ' AND p.rol = ?';
        params.push(filters.rol);
      }

      if (filters.servicio) {
        query += ' AND p.servicio = ?';
        params.push(filters.servicio);
      }

      query += ' ORDER BY per.apellido, per.nombre';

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
          p.*,
          CONCAT(per.nombre, ' ', per.apellido) as persona_nombre,
          r.nombre as rol_nombre,
          s.nombre as servicio_nombre,
          s.url as servicio_url
        FROM permisos p
        INNER JOIN usuarios u ON p.usuario = u.id_usuario
        INNER JOIN personas per ON u.persona = per.id_persona
        INNER JOIN roles r ON p.rol = r.id_rol
        INNER JOIN servicios s ON p.servicio = s.id_servicio
        WHERE p.id_permiso = ?`,
        [id]
      );
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  static async exists(usuario, rol, servicio) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM permisos WHERE usuario = ? AND rol = ? AND servicio = ?',
        [usuario, rol, servicio]
      );
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  static async create(permisoData) {
    try {
      const { usuario, rol, servicio } = permisoData;
      const [result] = await pool.query(
        'INSERT INTO permisos (usuario, rol, servicio) VALUES (?, ?, ?)',
        [usuario, rol, servicio]
      );
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  static async update(id, permisoData) {
    try {
      const { usuario, rol, servicio } = permisoData;
      const [result] = await pool.query(
        'UPDATE permisos SET usuario = ?, rol = ?, servicio = ? WHERE id_permiso = ?',
        [usuario, rol, servicio, id]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.query('DELETE FROM permisos WHERE id_permiso = ?', [id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async getPermisosByUsuario(usuarioId) {
    try {
      const [rows] = await pool.query(
        `SELECT 
          p.*,
          r.nombre as rol_nombre,
          s.nombre as servicio_nombre,
          s.url as servicio_url,
          m.modulo as modulo_nombre
        FROM permisos p
        INNER JOIN roles r ON p.rol = r.id_rol
        INNER JOIN servicios s ON p.servicio = s.id_servicio
        INNER JOIN modulos m ON s.modulo = m.id_modulo
        WHERE p.usuario = ?
        ORDER BY m.modulo, s.nombre`,
        [usuarioId]
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = Permiso;