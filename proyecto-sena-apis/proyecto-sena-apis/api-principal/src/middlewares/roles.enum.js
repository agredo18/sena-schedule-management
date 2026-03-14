/**
 * Roles del sistema CHRONOGEST SENA
 * Usados en el RBAC middleware para controlar permisos por módulo
 */
const ROLES = {
  ADMINISTRADOR: 'Administrador',  // id_rol = 1
  INSTRUCTOR: 'Instructor',         // id_rol = 2
  COORDINADOR: 'Coordinador',       // id_rol = 3 (rol Ambiente)
  APRENDIZ: 'Aprendiz',            // id_rol = 4 (rol Ficha)
};

/**
 * Mapa de permisos por rol y módulo
 * Acciones: leer, crear, actualizar, eliminar
 */
const PERMISOS = {
  [ROLES.ADMINISTRADOR]: {
    usuarios:  { leer: true,  crear: true,  actualizar: true,  eliminar: true  },
    ambientes: { leer: true,  crear: true,  actualizar: true,  eliminar: true  },
    fichas:    { leer: true,  crear: true,  actualizar: true,  eliminar: true  },
    horarios:  { leer: true,  crear: true,  actualizar: true,  eliminar: true  },
    areas:     { leer: true,  crear: true,  actualizar: true,  eliminar: true  },
    programas: { leer: true,  crear: true,  actualizar: true,  eliminar: true  },
    personas:  { leer: true,  crear: true,  actualizar: true,  eliminar: true  },
  },
  [ROLES.INSTRUCTOR]: {
    fichas:    { leer: true,  crear: true,  actualizar: true,  eliminar: true  },
    horarios:  { leer: true,  crear: true,  actualizar: true,  eliminar: true  },
    ambientes: { leer: true,  crear: false, actualizar: false, eliminar: false },
    areas:     { leer: true,  crear: false, actualizar: false, eliminar: false },
    programas: { leer: true,  crear: false, actualizar: false, eliminar: false },
    usuarios:  { leer: true,  crear: false, actualizar: false, eliminar: false },
    personas:  { leer: true,  crear: false, actualizar: false, eliminar: false },
  },
  [ROLES.COORDINADOR]: {
    // Coordinador = Rol Ambiente: solo lectura de ambientes y áreas
    ambientes: { leer: true,  crear: false, actualizar: false, eliminar: false },
    areas:     { leer: true,  crear: false, actualizar: false, eliminar: false },
  },
  [ROLES.APRENDIZ]: {
    // Aprendiz = Rol Ficha: solo lectura de fichas y programas
    fichas:    { leer: true,  crear: false, actualizar: false, eliminar: false },
    programas: { leer: true,  crear: false, actualizar: false, eliminar: false },
  },
};

module.exports = { ROLES, PERMISOS };
