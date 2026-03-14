const { pool } = require('../config/database');

class Matricula {
  
  /**
   * Obtener todas las matrículas
   */
  static async findAll(filters = {}) {
    try {
      let query = `
        SELECT 
          m.*,
          CONCAT(p.nombre, ' ', p.apellido) as persona_nombre,
          p.identificacion,
          c.codigo as curso_codigo,
          prog.nombre as programa_nombre
        FROM matriculas m
        INNER JOIN personas p ON m.persona = p.id_persona
        INNER JOIN cursos c ON m.curso = c.id_curso
        INNER JOIN programas prog ON c.programa = prog.id_programa
        WHERE 1=1
      `;
      
      const params = [];

      if (filters.curso) {
        query += ' AND m.curso = ?';
        params.push(filters.curso);
      }

      if (filters.persona) {
        query += ' AND m.persona = ?';
        params.push(filters.persona);
      }

      if (filters.estado) {
        query += ' AND m.estado = ?';
        params.push(filters.estado);
      }

      query += ' ORDER BY m.fecha_matricula DESC';

      const [rows] = await pool.query(query, params);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener matrícula por ID
   */
  static async findById(id) {
    try {
      const [rows] = await pool.query(
        `SELECT 
          m.*,
          CONCAT(p.nombre, ' ', p.apellido) as persona_nombre,
          p.identificacion,
          c.codigo as curso_codigo,
          prog.nombre as programa_nombre
        FROM matriculas m
        INNER JOIN personas p ON m.persona = p.id_persona
        INNER JOIN cursos c ON m.curso = c.id_curso
        INNER JOIN programas prog ON c.programa = prog.id_programa
        WHERE m.id_matricula = ?`,
        [id]
      );
      
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Verificar si existe matrícula
   */
  static async exists(persona, curso) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM matriculas WHERE persona = ? AND curso = ?',
        [persona, curso]
      );
      
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Crear nueva matrícula
   */
  static async create(matriculaData) {
    try {
      const { persona, curso, fecha_matricula, estado } = matriculaData;
      
      const [result] = await pool.query(
        'INSERT INTO matriculas (persona, curso, fecha_matricula, estado) VALUES (?, ?, ?, ?)',
        [persona, curso, fecha_matricula, estado || 'activo']
      );
      
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Actualizar matrícula
   */
  static async update(id, matriculaData) {
    try {
      const { persona, curso, fecha_matricula, estado } = matriculaData;
      
      const [result] = await pool.query(
        'UPDATE matriculas SET persona = ?, curso = ?, fecha_matricula = ?, estado = ? WHERE id_matricula = ?',
        [persona, curso, fecha_matricula, estado, id]
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Eliminar matrícula
   */
  static async delete(id) {
    try {
      const [result] = await pool.query(
        'UPDATE matriculas SET estado = ? WHERE id_matricula = ?',
        ['cancelado', id]
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = Matricula;