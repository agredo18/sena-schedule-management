const { pool } = require('../config/database');

class Persona {
  
  /**
   * Obtener todas las personas
   */
  static async findAll(filters = {}) {
    try {
      let query = `
        SELECT 
          p.*,
          m.nombre as municipio_nombre,
          d.nombre as departamento_nombre
        FROM personas p
        INNER JOIN municipios m ON p.municipio = m.id_municipio
        INNER JOIN departamentos d ON m.departamento_numerico = d.id_departamento
        WHERE 1=1
      `;
      
      const params = [];

      // Filtros opcionales
      if (filters.cargo) {
        query += ' AND p.cargo = ?';
        params.push(filters.cargo);
      }

      if (filters.estado) {
        query += ' AND p.estado = ?';
        params.push(filters.estado);
      }

      if (filters.municipio) {
        query += ' AND p.municipio = ?';
        params.push(filters.municipio);
      }

      query += ' ORDER BY p.apellido, p.nombre';

      const [rows] = await pool.query(query, params);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener persona por ID
   */
  static async findById(id) {
    try {
      const [rows] = await pool.query(
        `SELECT 
          p.*,
          m.nombre as municipio_nombre,
          d.nombre as departamento_nombre
        FROM personas p
        INNER JOIN municipios m ON p.municipio = m.id_municipio
        INNER JOIN departamentos d ON m.departamento_numerico = d.id_departamento
        WHERE p.id_persona = ?`,
        [id]
      );
      
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener persona por identificación
   */
  static async findByIdentificacion(identificacion) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM personas WHERE identificacion = ?',
        [identificacion]
      );
      
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Crear nueva persona
   */
  static async create(personaData) {
    try {
      const { nombre, apellido, identificacion, direccion, telefono, genero, municipio, cargo, estado } = personaData;
      
      const [result] = await pool.query(
        `INSERT INTO personas 
        (nombre, apellido, identificacion, direccion, telefono, genero, municipio, cargo, estado) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [nombre, apellido, identificacion, direccion, telefono, genero, municipio, cargo, estado || 'activo']
      );
      
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Actualizar persona
   */
  static async update(id, personaData) {
    try {
      const { nombre, apellido, identificacion, direccion, telefono, genero, municipio, cargo, estado } = personaData;
      
      const [result] = await pool.query(
        `UPDATE personas SET 
        nombre = ?, apellido = ?, identificacion = ?, direccion = ?, 
        telefono = ?, genero = ?, municipio = ?, cargo = ?, estado = ?
        WHERE id_persona = ?`,
        [nombre, apellido, identificacion, direccion, telefono, genero, municipio, cargo, estado, id]
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Eliminar persona (soft delete - cambiar estado)
   */
  static async delete(id) {
    try {
      const [result] = await pool.query(
        'UPDATE personas SET estado = ? WHERE id_persona = ?',
        ['inactivo', id]
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Eliminar permanentemente
   */
  static async hardDelete(id) {
    try {
      const [result] = await pool.query(
        'DELETE FROM personas WHERE id_persona = ?',
        [id]
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener personas por cargo
   */
  static async findByCargo(cargo) {
    try {
      const [rows] = await pool.query(
        `SELECT 
          p.*,
          m.nombre as municipio_nombre
        FROM personas p
        INNER JOIN municipios m ON p.municipio = m.id_municipio
        WHERE p.cargo = ? AND p.estado = 'activo'
        ORDER BY p.apellido, p.nombre`,
        [cargo]
      );
      
      return rows;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = Persona;