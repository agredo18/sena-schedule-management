require('dotenv').config();

/**
 * knexfile.js — Configuración de Knex para migraciones DB
 * Base de datos: proyecto_formativo_db (MySQL/MariaDB)
 */
module.exports = {
  development: {
    client: 'mysql2',
    connection: {
      host:     process.env.DB_HOST     || 'localhost',
      port:     process.env.DB_PORT     || 3306,
      user:     process.env.DB_USER     || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME     || 'proyecto_formativo_db',
      charset:  'utf8mb4',
    },
    migrations: {
      directory: './database/migrations',
      tableName:  'knex_migrations',
    },
    seeds: {
      directory: './database/seeds',
    },
  },

  production: {
    client: 'mysql2',
    connection: {
      host:     process.env.DB_HOST,
      port:     process.env.DB_PORT || 3306,
      user:     process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      ssl:      { rejectUnauthorized: false },
    },
    migrations: {
      directory: './database/migrations',
      tableName:  'knex_migrations',
    },
  },
};
