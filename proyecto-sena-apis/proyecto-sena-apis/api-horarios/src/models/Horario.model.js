const { pool } = require('../config/database');

class Horario {

  /**
   * Obtener todos los horarios
   */
  static async findAll(filters = {}) {
    try {
      let query = 'SELECT * FROM horarios WHERE 1=1';
      const params = [];

      if (filters.id_curso) {
        query += ' AND id_curso = ?';
        params.push(filters.id_curso);
      }

      if (filters.id_ambiente) {
        query += ' AND id_ambiente = ?';
        params.push(filters.id_ambiente);
      }

      if (filters.dia) {
        query += ' AND dia = ?';
        params.push(filters.dia);
      }

      if (filters.estado) {
        query += ' AND estado = ?';
        params.push(filters.estado);
      }

      query += ' ORDER BY dia, hora_inicio';

      const [rows] = await pool.query(query, params);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener horario por ID
   */
  static async findById(id) {
    try {
      const [rows] = await pool.query('SELECT * FROM horarios WHERE id_horario = ?', [id]);
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Crear nuevo horario
   */
  static async create(horarioData) {
    try {
      const { id_curso, id_ambiente, dia, hora_inicio, hora_fin, estado } = horarioData;

      const [result] = await pool.query(
        `INSERT INTO horarios (id_curso, id_ambiente, dia, hora_inicio, hora_fin, estado) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [id_curso, id_ambiente, dia, hora_inicio, hora_fin, estado || 'activo']
      );

      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Actualizar horario
   */
  static async update(id, horarioData) {
    try {
      const { id_curso, id_ambiente, dia, hora_inicio, hora_fin, estado } = horarioData;

      const [result] = await pool.query(
        `UPDATE horarios 
         SET id_curso = ?, id_ambiente = ?, dia = ?, hora_inicio = ?, hora_fin = ?, estado = ? 
         WHERE id_horario = ?`,
        [id_curso, id_ambiente, dia, hora_inicio, hora_fin, estado, id]
      );

      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Eliminar horario (soft delete)
   */
  static async delete(id) {
    try {
      const [result] = await pool.query(
        'UPDATE horarios SET estado = ? WHERE id_horario = ?',
        ['cancelado', id]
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
      const [result] = await pool.query('DELETE FROM horarios WHERE id_horario = ?', [id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener horarios por curso
   */
  static async findByCurso(idCurso) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM horarios WHERE id_curso = ? ORDER BY dia, hora_inicio',
        [idCurso]
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener horarios por ambiente
   */
  static async findByAmbiente(idAmbiente) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM horarios WHERE id_ambiente = ? ORDER BY dia, hora_inicio',
        [idAmbiente]
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Verificar conflicto de horario en un ambiente
   */
  static async hasConflict(id_ambiente, dia, hora_inicio, hora_fin, excludeId = null) {
    try {
      let query = `
        SELECT * FROM horarios 
        WHERE id_ambiente = ? 
        AND dia = ? 
        AND estado = 'activo'
        AND (
          hora_inicio < ? AND hora_fin > ?
        )
      `;

      const params = [id_ambiente, dia, hora_fin, hora_inicio];

      if (excludeId) {
        query += ' AND id_horario != ?';
        params.push(excludeId);
      }

      const [rows] = await pool.query(query, params);
      return rows.length > 0;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = Horario;