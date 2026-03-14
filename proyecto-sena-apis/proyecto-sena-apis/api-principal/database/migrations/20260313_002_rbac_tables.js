/**
 * Migration 002 — RBAC Tables
 * Agrega tabla de permisos granulares por rol+módulo+acción
 * para controlar acceso: ADMIN, INSTRUCTOR, AMBIENTE, FICHA
 */

exports.up = async function (knex) {
  // ─── rol_permisos_modulo ──────────────────────────────────────────────────
  // Tabla que mapea: un rol puede (o no) ejecutar una acción sobre un módulo
  // Acciones: leer, crear, actualizar, eliminar
  const hasRolPermisos = await knex.schema.hasTable('rol_permisos_modulo');
  if (!hasRolPermisos) {
    await knex.schema.createTable('rol_permisos_modulo', (t) => {
      t.increments('id').primary();
      t.integer('rol_id').unsigned().notNullable()
        .references('id_rol').inTable('roles').onDelete('CASCADE');
      t.string('modulo', 50).notNullable();  // 'usuarios','ambientes','fichas','horarios','areas','programas'
      t.boolean('puede_leer').defaultTo(false);
      t.boolean('puede_crear').defaultTo(false);
      t.boolean('puede_actualizar').defaultTo(false);
      t.boolean('puede_eliminar').defaultTo(false);
      t.unique(['rol_id', 'modulo']);
      t.timestamps(true, true);
    });

    // Seed de permisos iniciales basados en la matriz RBAC:
    // Roles en DB: 1=Administrador, 2=Instructor, 3=Coordinador, 4=Aprendiz
    await knex('rol_permisos_modulo').insert([
      // ── ADMINISTRADOR (id=1) — acceso total ─────────────────────────────
      { rol_id: 1, modulo: 'usuarios',   puede_leer: true, puede_crear: true, puede_actualizar: true, puede_eliminar: true },
      { rol_id: 1, modulo: 'ambientes',  puede_leer: true, puede_crear: true, puede_actualizar: true, puede_eliminar: true },
      { rol_id: 1, modulo: 'fichas',     puede_leer: true, puede_crear: true, puede_actualizar: true, puede_eliminar: true },
      { rol_id: 1, modulo: 'horarios',   puede_leer: true, puede_crear: true, puede_actualizar: true, puede_eliminar: true },
      { rol_id: 1, modulo: 'areas',      puede_leer: true, puede_crear: true, puede_actualizar: true, puede_eliminar: true },
      { rol_id: 1, modulo: 'programas',  puede_leer: true, puede_crear: true, puede_actualizar: true, puede_eliminar: true },
      { rol_id: 1, modulo: 'personas',   puede_leer: true, puede_crear: true, puede_actualizar: true, puede_eliminar: true },
      // ── INSTRUCTOR (id=2) — CRUD en fichas/horarios, lectura en resto ────
      { rol_id: 2, modulo: 'fichas',     puede_leer: true, puede_crear: true, puede_actualizar: true, puede_eliminar: true },
      { rol_id: 2, modulo: 'horarios',   puede_leer: true, puede_crear: true, puede_actualizar: true, puede_eliminar: true },
      { rol_id: 2, modulo: 'ambientes',  puede_leer: true, puede_crear: false, puede_actualizar: false, puede_eliminar: false },
      { rol_id: 2, modulo: 'areas',      puede_leer: true, puede_crear: false, puede_actualizar: false, puede_eliminar: false },
      { rol_id: 2, modulo: 'programas',  puede_leer: true, puede_crear: false, puede_actualizar: false, puede_eliminar: false },
      { rol_id: 2, modulo: 'usuarios',   puede_leer: true, puede_crear: false, puede_actualizar: false, puede_eliminar: false },
      // ── COORDINADOR/AMBIENTE (id=3) — solo lectura de ambientes ──────────
      { rol_id: 3, modulo: 'ambientes',  puede_leer: true, puede_crear: false, puede_actualizar: false, puede_eliminar: false },
      { rol_id: 3, modulo: 'areas',      puede_leer: true, puede_crear: false, puede_actualizar: false, puede_eliminar: false },
      // ── APRENDIZ/FICHA (id=4) — solo lectura de fichas ───────────────────
      { rol_id: 4, modulo: 'fichas',     puede_leer: true, puede_crear: false, puede_actualizar: false, puede_eliminar: false },
      { rol_id: 4, modulo: 'programas',  puede_leer: true, puede_crear: false, puede_actualizar: false, puede_eliminar: false },
    ]);
  }
};

exports.down = async function (knex) {
  await knex.schema.dropTableIfExists('rol_permisos_modulo');
};
