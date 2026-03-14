/**
 * DOMAIN LAYER — Usuario Entity
 * Entidad pura, sin dependencias de infraestructura
 */
class Usuario {
  constructor({ id_usuario, persona, aplicativo_numerico, estado, persona_nombre, cargo, aplicativo_nombre }) {
    this.id_usuario         = id_usuario;
    this.persona            = persona;
    this.aplicativo_numerico = aplicativo_numerico;
    this.estado             = estado ?? 'activo';
    this.persona_nombre     = persona_nombre ?? null;
    this.cargo              = cargo ?? null;
    this.aplicativo_nombre  = aplicativo_nombre ?? null;
  }

  isActive() {
    return this.estado === 'activo';
  }

  deactivate() {
    this.estado = 'inactivo';
  }
}

module.exports = Usuario;
