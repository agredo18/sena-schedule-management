const { pool } = require('../config/database');

class Curso {
  
  /**
   * Obtener todos los cursos
   */
  static async findAll(filters = {}) {
    try {
      let query = `
        SELECT 
          c.*,
          p.nombre as programa_nombre,
          p.tipo as programa_tipo,
          a.nombre as area_nombre,
          s.nombre as sede_nombre,
          CONCAT(per.nombre, ' ', per.apellido) as lider_nombre
        FROM cursos c
        INNER JOIN programas p ON c.programa = p.id_programa
        INNER JOIN areas a ON c.area = a.id_area
        INNER JOIN sedes s ON a.sede = s.id_sede
        LEFT JOIN personas per ON c.lider = per.id_persona
        WHERE 1=1
      `;
      
      const params = [];

      // Filtros opcionales
      if (filters.programa) {
        query += ' AND c.programa = ?';
        params.push(filters.programa);
      }

      if (filters.area) {
        query += ' AND c.area = ?';
        params.push(filters.area);
      }

      if (filters.estado) {
        query += ' AND c.estado = ?';
        params.push(filters.estado);
      }

      query += ' ORDER BY c.fecha_inicio DESC';

      const [rows] = await pool.query(query, params);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener curso por ID
   */
  static async findById(id) {
    try {
      const [rows] = await pool.query(
        `SELECT 
          c.*,
          p.nombre as programa_nombre,
          p.tipo as programa_tipo,
          a.nombre as area_nombre,
          s.nombre as sede_nombre,
          CONCAT(per.nombre, ' ', per.apellido) as lider_nombre
        FROM cursos c
        INNER JOIN programas p ON c.programa = p.id_programa
        INNER JOIN areas a ON c.area = a.id_area
        INNER JOIN sedes s ON a.sede = s.id_sede
        LEFT JOIN personas per ON c.lider = per.id_persona
        WHERE c.id_curso = ?`,
        [id]
      );
      
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener curso por código
   */
  static async findByCodigo(codigo) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM cursos WHERE codigo = ?',
        [codigo]
      );
      
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Crear nuevo curso
   */
  static async create(cursoData) {
    try {
      const { codigo, fecha_inicio, fecha_fin, fta_lectiva, area, programa, lider, estado } = cursoData;
      
      const [result] = await pool.query(
        `INSERT INTO cursos 
        (codigo, fecha_inicio, fecha_fin, fta_lectiva, area, programa, lider, estado) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [codigo, fecha_inicio, fecha_fin, fta_lectiva, area, programa, lider || null, estado || 'activo']
      );
      
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Actualizar curso
   */
  static async update(id, cursoData) {
    try {
      const { codigo, fecha_inicio, fecha_fin, fta_lectiva, area, programa, lider, estado } = cursoData;
      
      const [result] = await pool.query(
        `UPDATE cursos SET 
        codigo = ?, fecha_inicio = ?, fecha_fin = ?, fta_lectiva = ?, 
        area = ?, programa = ?, lider = ?, estado = ?
        WHERE id_curso = ?`,
        [codigo, fecha_inicio, fecha_fin, fta_lectiva, area, programa, lider, estado, id]
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Eliminar curso (soft delete)
   */
  static async delete(id) {
    try {
      const [result] = await pool.query(
        'UPDATE cursos SET estado = ? WHERE id_curso = ?',
        ['cancelado', id]
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener aprendices matriculados en un curso
   */
  static async getAprendices(id) {
    try {
      const [rows] = await pool.query(
        `SELECT 
          p.id_persona,
          p.nombre,
          p.apellido,
          p.identificacion,
          m.fecha_matricula,
          m.estado as estado_matricula
        FROM matriculas m
        INNER JOIN personas p ON m.persona = p.id_persona
        WHERE m.curso = ? AND m.estado = 'activo'
        ORDER BY p.apellido, p.nombre`,
        [id]
      );
      
      return rows;
    } catch (error) {
      throw error;
    }
  }

}

module.exports = Curso;