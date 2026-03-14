/**
 * Migration 001 — Schema Inicial
 * Captura el estado actual del proyecto_formativo_db
 * NOTA: Esta migración es solo registrada para Knex. el schema ya existe en la DB.
 * Se usa IF NOT EXISTS para no romper una DB existente.
 */

exports.up = async function (knex) {
  // ─── 1. centro_formacion ───────────────────────────────────────────────────
  const hasCentro = await knex.schema.hasTable('centro_formacion');
  if (!hasCentro) {
    await knex.schema.createTable('centro_formacion', (t) => {
      t.increments('id_centro').primary();
      t.string('nombre', 50).notNullable();
      t.timestamps(true, true);
    });
  }

  // ─── 2. departamentos ──────────────────────────────────────────────────────
  const hasDept = await knex.schema.hasTable('departamentos');
  if (!hasDept) {
    await knex.schema.createTable('departamentos', (t) => {
      t.increments('id_departamento').primary();
      t.string('nombre', 50).notNullable();
      t.timestamps(true, true);
    });
  }

  // ─── 3. municipios ────────────────────────────────────────────────────────
  const hasMun = await knex.schema.hasTable('municipios');
  if (!hasMun) {
    await knex.schema.createTable('municipios', (t) => {
      t.increments('id_municipio').primary();
      t.string('nombre', 50).notNullable();
      t.integer('departamento_numerico').unsigned().notNullable()
        .references('id_departamento').inTable('departamentos');
      t.timestamps(true, true);
    });
  }

  // ─── 4. sedes ─────────────────────────────────────────────────────────────
  const hasSede = await knex.schema.hasTable('sedes');
  if (!hasSede) {
    await knex.schema.createTable('sedes', (t) => {
      t.increments('id_sede').primary();
      t.string('nombre', 50).notNullable();
      t.integer('centro_formacion_numerico').unsigned().notNullable()
        .references('id_centro').inTable('centro_formacion');
      t.timestamps(true, true);
    });
  }

  // ─── 5. ambientes ─────────────────────────────────────────────────────────
  const hasAmb = await knex.schema.hasTable('ambientes');
  if (!hasAmb) {
    await knex.schema.createTable('ambientes', (t) => {
      t.increments('id_ambiente').primary();
      t.string('nombre', 50).notNullable();
      t.integer('municipio').unsigned().notNullable()
        .references('id_municipio').inTable('municipios');
      t.integer('sede').unsigned().notNullable()
        .references('id_sede').inTable('sedes');
      t.timestamps(true, true);
    });
  }

  // ─── 6. aplicativos ───────────────────────────────────────────────────────
  const hasApl = await knex.schema.hasTable('aplicativos');
  if (!hasApl) {
    await knex.schema.createTable('aplicativos', (t) => {
      t.increments('id_aplicativo').primary();
      t.string('nombre', 50).notNullable().unique();
      t.timestamps(true, true);
    });
  }

  // ─── 7. roles ─────────────────────────────────────────────────────────────
  const hasRoles = await knex.schema.hasTable('roles');
  if (!hasRoles) {
    await knex.schema.createTable('roles', (t) => {
      t.increments('id_rol').primary();
      t.string('nombre', 20).notNullable();
      t.integer('aplicativo_numerico').unsigned().notNullable()
        .references('id_aplicativo').inTable('aplicativos');
      t.timestamps(true, true);
    });
  }

  // ─── 8. personas ──────────────────────────────────────────────────────────
  const hasPersona = await knex.schema.hasTable('personas');
  if (!hasPersona) {
    await knex.schema.createTable('personas', (t) => {
      t.increments('id_persona').primary();
      t.string('nombre', 50).notNullable();
      t.string('apellido', 50).notNullable();
      t.bigInteger('identificacion').notNullable().unique();
      t.string('direccion', 50).nullable();
      t.string('telefono', 20).nullable();
      t.enu('genero', ['masculino', 'femenino', 'otro']).notNullable();
      t.integer('municipio').unsigned().notNullable()
        .references('id_municipio').inTable('municipios');
      t.enu('cargo', ['instructor', 'administrador', 'aprendiz', 'coordinador']).notNullable();
      t.enu('estado', ['activo', 'inactivo']).defaultTo('activo');
      t.timestamps(true, true);
    });
  }

  // ─── 9. usuarios ──────────────────────────────────────────────────────────
  const hasUsuario = await knex.schema.hasTable('usuarios');
  if (!hasUsuario) {
    await knex.schema.createTable('usuarios', (t) => {
      t.increments('id_usuario').primary();
      t.integer('persona').unsigned().notNullable()
        .references('id_persona').inTable('personas');
      t.integer('aplicativo_numerico').unsigned().notNullable()
        .references('id_aplicativo').inTable('aplicativos');
      t.enu('estado', ['activo', 'inactivo']).defaultTo('activo');
      t.unique(['persona', 'aplicativo_numerico']);
      t.timestamps(true, true);
    });
  }

  // ─── 10. credenciales ─────────────────────────────────────────────────────
  const hasCred = await knex.schema.hasTable('credenciales');
  if (!hasCred) {
    await knex.schema.createTable('credenciales', (t) => {
      t.increments('id_credencial').primary();
      t.string('login', 50).notNullable().unique();
      t.string('password', 255).notNullable();
      t.integer('rol').unsigned().notNullable()
        .references('id_rol').inTable('roles');
      t.integer('usuario').unsigned().notNullable()
        .references('id_usuario').inTable('usuarios').onDelete('CASCADE');
      t.timestamps(true, true);
    });
  }

  // ─── 11. accesos ──────────────────────────────────────────────────────────
  const hasAcceso = await knex.schema.hasTable('accesos');
  if (!hasAcceso) {
    await knex.schema.createTable('accesos', (t) => {
      t.increments('id_acceso').primary();
      t.string('token', 200).notNullable();
      t.integer('usuario').unsigned().notNullable()
        .references('id_usuario').inTable('usuarios').onDelete('CASCADE');
      t.timestamp('fecha_creacion').defaultTo(knex.fn.now());
      t.datetime('fecha_salida').nullable();
      t.enu('estado', ['activo', 'inactivo', 'expirado']).defaultTo('activo');
    });
  }

  // ─── 12. areas ────────────────────────────────────────────────────────────
  const hasArea = await knex.schema.hasTable('areas');
  if (!hasArea) {
    await knex.schema.createTable('areas', (t) => {
      t.increments('id_area').primary();
      t.string('nombre', 50).notNullable();
      t.integer('sede').unsigned().notNullable()
        .references('id_sede').inTable('sedes');
      t.timestamps(true, true);
    });
  }

  // ─── 13. programas ────────────────────────────────────────────────────────
  const hasPrograma = await knex.schema.hasTable('programas');
  if (!hasPrograma) {
    await knex.schema.createTable('programas', (t) => {
      t.increments('id_programa').primary();
      t.string('nombre', 50).notNullable();
      t.enu('tipo', ['tecnologo', 'tecnico', 'especializacion', 'curso_corto']).notNullable();
      t.timestamps(true, true);
    });
  }

  // ─── 14. cursos (fichas) ──────────────────────────────────────────────────
  const hasCurso = await knex.schema.hasTable('cursos');
  if (!hasCurso) {
    await knex.schema.createTable('cursos', (t) => {
      t.increments('id_curso').primary();
      t.string('codigo', 20).notNullable().unique();
      t.date('fecha_inicio').notNullable();
      t.date('fecha_fin').notNullable();
      t.date('fta_lectiva').nullable();
      t.integer('area').unsigned().notNullable()
        .references('id_area').inTable('areas');
      t.integer('programa').unsigned().notNullable()
        .references('id_programa').inTable('programas');
      t.integer('lider').unsigned().nullable()
        .references('id_persona').inTable('personas').onDelete('SET NULL');
      t.enu('estado', ['activo', 'finalizado', 'cancelado']).defaultTo('activo');
      t.timestamps(true, true);
    });
  }

  // ─── 15. matriculas ───────────────────────────────────────────────────────
  const hasMatricula = await knex.schema.hasTable('matriculas');
  if (!hasMatricula) {
    await knex.schema.createTable('matriculas', (t) => {
      t.increments('id_matricula').primary();
      t.integer('persona').unsigned().notNullable()
        .references('id_persona').inTable('personas').onDelete('CASCADE');
      t.integer('curso').unsigned().notNullable()
        .references('id_curso').inTable('cursos').onDelete('CASCADE');
      t.enu('estado', ['activo', 'retirado', 'graduado', 'cancelado']).defaultTo('activo');
      t.date('fecha_matricula').notNullable();
      t.unique(['persona', 'curso']);
      t.timestamps(true, true);
    });
  }

  // ─── 16. modulos ──────────────────────────────────────────────────────────
  const hasModulo = await knex.schema.hasTable('modulos');
  if (!hasModulo) {
    await knex.schema.createTable('modulos', (t) => {
      t.increments('id_modulo').primary();
      t.integer('aplicativo').unsigned().notNullable()
        .references('id_aplicativo').inTable('aplicativos').onDelete('CASCADE');
      t.string('modulo', 50).notNullable();
      t.timestamps(true, true);
    });
  }

  // ─── 17. servicios ────────────────────────────────────────────────────────
  const hasServicio = await knex.schema.hasTable('servicios');
  if (!hasServicio) {
    await knex.schema.createTable('servicios', (t) => {
      t.increments('id_servicio').primary();
      t.string('nombre', 50).notNullable();
      t.string('url', 100).notNullable();
      t.integer('modulo').unsigned().notNullable()
        .references('id_modulo').inTable('modulos');
      t.timestamps(true, true);
    });
  }

  // ─── 18. permisos ─────────────────────────────────────────────────────────
  const hasPermiso = await knex.schema.hasTable('permisos');
  if (!hasPermiso) {
    await knex.schema.createTable('permisos', (t) => {
      t.increments('id_permiso').primary();
      t.integer('usuario').unsigned().notNullable()
        .references('id_usuario').inTable('usuarios');
      t.integer('rol').unsigned().notNullable()
        .references('id_rol').inTable('roles');
      t.integer('servicio').unsigned().notNullable()
        .references('id_servicio').inTable('servicios');
      t.unique(['usuario', 'rol', 'servicio']);
      t.timestamps(true, true);
    });
  }
};

exports.down = async function (knex) {
  // Eliminación en orden inverso de dependencias
  const tables = [
    'permisos', 'servicios', 'modulos', 'matriculas',
    'cursos', 'programas', 'areas', 'accesos',
    'credenciales', 'usuarios', 'personas', 'roles',
    'aplicativos', 'ambientes', 'sedes', 'municipios',
    'departamentos', 'centro_formacion',
  ];
  for (const table of tables) {
    await knex.schema.dropTableIfExists(table);
  }
};
