/**
 * DOMAIN LAYER — Curso (Ficha) Entity
 */
class Curso {
  constructor({ id_curso, codigo, fecha_inicio, fecha_fin, fta_lectiva, area, programa, lider, estado, area_nombre, programa_nombre, lider_nombre }) {
    this.id_curso       = id_curso;
    this.codigo         = codigo;
    this.fecha_inicio   = fecha_inicio;
    this.fecha_fin      = fecha_fin;
    this.fta_lectiva    = fta_lectiva ?? null;
    this.area           = area;
    this.programa       = programa;
    this.lider          = lider ?? null;
    this.estado         = estado ?? 'activo';
    this.area_nombre    = area_nombre ?? null;
    this.programa_nombre = programa_nombre ?? null;
    this.lider_nombre   = lider_nombre ?? null;
  }

  isActive() {
    return this.estado === 'activo';
  }
}

module.exports = Curso;
