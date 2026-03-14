/**
 * APPLICATION LAYER — Casos de uso para Usuarios
 */
const Usuario = require('../../domain/users/Usuario.entity');

class GetAllUsuariosUseCase {
  constructor(usuarioRepository) {
    this.usuarioRepository = usuarioRepository;
  }
  async execute() {
    const rows = await this.usuarioRepository.findAll();
    return rows.map(r => new Usuario(r));
  }
}

class GetUsuarioByIdUseCase {
  constructor(usuarioRepository) {
    this.usuarioRepository = usuarioRepository;
  }
  async execute(id) {
    const row = await this.usuarioRepository.findById(id);
    if (!row) throw new Error(`Usuario con id ${id} no encontrado`);
    return new Usuario(row);
  }
}

class CreateUsuarioUseCase {
  constructor(usuarioRepository) {
    this.usuarioRepository = usuarioRepository;
  }
  async execute(data) {
    const { persona, aplicativo_numerico, estado } = data;
    if (!persona || !aplicativo_numerico) throw new Error('persona y aplicativo_numerico son requeridos');
    const insertId = await this.usuarioRepository.create({ persona, aplicativo_numerico, estado });
    return this.usuarioRepository.findById(insertId);
  }
}

class UpdateUsuarioUseCase {
  constructor(usuarioRepository) {
    this.usuarioRepository = usuarioRepository;
  }
  async execute(id, data) {
    const updated = await this.usuarioRepository.update(id, data);
    if (!updated) throw new Error(`Usuario con id ${id} no encontrado`);
    return this.usuarioRepository.findById(id);
  }
}

class DeleteUsuarioUseCase {
  constructor(usuarioRepository) {
    this.usuarioRepository = usuarioRepository;
  }
  async execute(id) {
    const deleted = await this.usuarioRepository.delete(id);
    if (!deleted) throw new Error(`Usuario con id ${id} no encontrado`);
    return { message: 'Usuario desactivado correctamente' };
  }
}

module.exports = {
  GetAllUsuariosUseCase,
  GetUsuarioByIdUseCase,
  CreateUsuarioUseCase,
  UpdateUsuarioUseCase,
  DeleteUsuarioUseCase,
};
