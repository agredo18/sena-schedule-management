const { pool } = require('../config/database');

class AsignacionAprendiz {
  
  /**
   * Obtener todas las asignaciones
   */
  static async findAll(filters = {}) {
    try {
      let query = 'SELECT * FROM asignaciones_aprendices WHERE 1=1';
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
        'SELECT * FROM asignaciones_aprendices WHERE id_asignacion_aprendiz = ?',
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
      const { id_horario, id_persona, fecha_inicio, fecha_fin, observaciones, estado } = asignacionData;
      
      const [result] = await pool.query(
        `INSERT INTO asignaciones_aprendices 
         (id_horario, id_persona, fecha_inicio, fecha_fin, observaciones, estado) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [id_horario, id_persona, fecha_inicio, fecha_fin || null, observaciones || null, estado || 'activo']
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
      const { id_horario, id_persona, fecha_inicio, fecha_fin, observaciones, estado } = asignacionData;
      
      const [result] = await pool.query(
        `UPDATE asignaciones_aprendices 
         SET id_horario = ?, id_persona = ?, fecha_inicio = ?, fecha_fin = ?, 
             observaciones = ?, estado = ? 
         WHERE id_asignacion_aprendiz = ?`,
        [id_horario, id_persona, fecha_inicio, fecha_fin, observaciones, estado, id]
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
        'UPDATE asignaciones_aprendices SET estado = ? WHERE id_asignacion_aprendiz = ?',
        ['retirado', id]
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
        'DELETE FROM asignaciones_aprendices WHERE id_asignacion_aprendiz = ?',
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
        'SELECT * FROM asignaciones_aprendices WHERE id_horario = ? AND estado = "activo"',
        [idHorario]
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener horarios asignados a un aprendiz
   */
  static async findByAprendiz(idAprendiz) {
    try {
      const [rows] = await pool.query(
        `SELECT 
          aa.*,
          h.id_curso,
          h.id_ambiente,
          h.dia,
          h.hora_inicio,
          h.hora_fin
         FROM asignaciones_aprendices aa
         INNER JOIN horarios h ON aa.id_horario = h.id_horario
         WHERE aa.id_persona = ? AND aa.estado = 'activo'
         ORDER BY h.dia, h.hora_inicio`,
        [idAprendiz]
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Verificar si un aprendiz ya está asignado a un horario
   */
  static async exists(idHorario, idAprendiz) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM asignaciones_aprendices WHERE id_horario = ? AND id_persona = ?',
        [idHorario, idAprendiz]
      );
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = AsignacionAprendiz;