const { pool } = require('../config/database');

class AsignacionInstructor {
  
  /**
   * Obtener todas las asignaciones
   */
  static async findAll(filters = {}) {
    try {
      let query = 'SELECT * FROM asignaciones_instructores WHERE 1=1';
      const params = [];

      if (filters.id_horario) {
        query += ' AND id_horario = ?';
        params.push(filters.id_horario);
      }

      if (filters.id_persona) {
        query += ' AND id_persona = ?';
        params.push(filters.id_persona);
      }

      if (filters.estado) {
        query += ' AND estado = ?';
        params.push(filters.estado);
      }

      query += ' ORDER BY fecha_inicio DESC';

      const [rows] = await pool.query(query, params);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener asignación por ID
   */
  static async findById(id) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM asignaciones_instructores WHERE id_asignacion_instructor = ?',
        [id]
      );
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Crear nueva asignación
   */
  static async create(asignacionData) {
    try {
      const { id_horario, id_persona, fecha_inicio, fecha_fin, horas, observaciones, estado } = asignacionData;
      
      const [result] = await pool.query(
        `INSERT INTO asignaciones_instructores 
         (id_horario, id_persona, fecha_inicio, fecha_fin, horas, observaciones, estado) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [id_horario, id_persona, fecha_inicio, fecha_fin || null, horas, observaciones || null, estado || 'activo']
      );
      
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Actualizar asignación
   */
  static async update(id, asignacionData) {
    try {
      const { id_horario, id_persona, fecha_inicio, fecha_fin, horas, observaciones, estado } = asignacionData;
      
      const [result] = await pool.query(
        `UPDATE asignaciones_instructores 
         SET id_horario = ?, id_persona = ?, fecha_inicio = ?, fecha_fin = ?, 
             horas = ?, observaciones = ?, estado = ? 
         WHERE id_asignacion_instructor = ?`,
        [id_horario, id_persona, fecha_inicio, fecha_fin, horas, observaciones, estado, id]
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Eliminar asignación
   */
  static async delete(id) {
    try {
      const [result] = await pool.query(
        'UPDATE asignaciones_instructores SET estado = ? WHERE id_asignacion_instructor = ?',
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
        'DELETE FROM asignaciones_instructores WHERE id_asignacion_instructor = ?',
        [id]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener asignaciones por horario
   */
  static async findByHorario(idHorario) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM asignaciones_instructores WHERE id_horario = ? AND estado = "activo"',
        [idHorario]
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener horarios asignados a un instructor
   */
  static async findByInstructor(idInstructor) {
    try {
      const [rows] = await pool.query(
        `SELECT 
          ai.*,
          h.id_curso,
          h.id_ambiente,
          h.dia,
          h.hora_inicio,
          h.hora_fin
         FROM asignaciones_instructores ai
         INNER JOIN horarios h ON ai.id_horario = h.id_horario
         WHERE ai.id_persona = ? AND ai.estado = 'activo'
         ORDER BY h.dia, h.hora_inicio`,
        [idInstructor]
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Verificar si un instructor ya está asignado a un horario
   */
  static async exists(idHorario, idInstructor) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM asignaciones_instructores WHERE id_horario = ? AND id_persona = ? AND estado = "activo"',
        [idHorario, idInstructor]
      );
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = AsignacionInstructor;