/**
 * DOMAIN LAYER — Ambiente Entity
 */
class Ambiente {
  constructor({ id_ambiente, nombre, municipio, sede, municipio_nombre, departamento_nombre, sede_nombre, centro_formacion_nombre, created_at, updated_at }) {
    this.id_ambiente              = id_ambiente;
    this.nombre                   = nombre;
    this.municipio                = municipio;
    this.sede                     = sede;
    this.municipio_nombre         = municipio_nombre ?? null;
    this.departamento_nombre      = departamento_nombre ?? null;
    this.sede_nombre              = sede_nombre ?? null;
    this.centro_formacion_nombre  = centro_formacion_nombre ?? null;
    this.created_at               = created_at;
    this.updated_at               = updated_at;
  }
}

module.exports = Ambiente;
