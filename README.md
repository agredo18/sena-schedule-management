# Sistema de Gestión de Horarios SENA

Proyecto fullstack reestructurado para la gestión de horarios académicos del SENA utilizando tecnologías modernas y Arquitectura Hexagonal.

## Estructura del Proyecto

El proyecto está dividido en tres componentes principales orquestados por Docker:

1. **sena-backend (Next.js)**: API Rest implementada con Next.js (App Router Route Handlers), conectada a MySQL.
2. **sena-frontend (Angular)**: Aplicación SPA desarrollada en Angular 17+ y estilizada con Bootstrap.
3. **database**: Base de datos MySQL 8.0 cargada automáticamente con el archivo `proyecto_formativo..sql`.

---

## Arquitectura Aplicada

Se implementó **Arquitectura Hexagonal (Puertos y Adaptadores)** en el backend para desacoplar el dominio de la infraestructura:

- **Domain Layer (`/domain`)**: Contiene las Entidades (Instructor, Ambiente, Ficha) y los Repositorios (Interfaces que definen contratos como `IInstructorRepository`). En esta capa también residen los Casos de Uso (`InstructorUseCases`), los cuales contienen la lógica de negocio puramente agnóstica a la base de datos o el framework web.
- **Application Layer (`/application/services`)**: Servicios horizontales como `AuthService` que gestionan el control de acceso y tokens JWT (RBAC/RLS).
- **Infrastructure Layer (`/infrastructure`)**: Implementaciones concretas de los repositorios (`MysqlInstructorRepository`), la conexión a la base de datos Knex, y el middleware de seguridad.
- **Interfaces Layer (`/app/api`)**: Controladores de Next.js que exponen los endpoints REST.

El frontend sigue las convenciones de Angular, con un `ApiService` central en el módulo `core`, y componentes independientes en `features/` orquestados por el App Component.

## Seguridad (RIBC y RLS)
El sistema incluye un sistema de validación JWT (JSON Web Tokens). Cada endpoint en el backend está protegido mediante el middleware `withAuth()`, el cual verifica el acceso contra la matriz de RBAC almacenada en la base de datos (`rol_permisos_modulo`), permitiendo CRUD en base al rol del usuario. Las vistas restrictivas en el frontend complementan esta seguridad de capa de datos.

---

## Cómo Ejecutar el Proyecto

Este proyecto está 100% dockerizado, lo que facilita enormemente su despliegue y pruebas.

### Opción Recomendada (Docker)

Asegúrate de tener instalado [Docker Desktop](https://www.docker.com/products/docker-desktop/). Luego, sitúate en la raíz del proyecto y ejecuta:

```bash
docker compose up -d --build
```

Esto desplegará:
- **Base de Datos MySQL**: Puerto `3306`
- **Backend (Next.js API)**: Puerto `3000` (`http://localhost:3000/api`)
- **Frontend (Angular)**: Puerto `8080` (`http://localhost:8080`)

### Opción Manual (En terminales separadas)

Si deseas probar o depurar cada capa sin Docker, puedes hacerlo así:

1. Levantar el Front:
```bash
cd sena-frontend
npm run start
```

2. Levantar el Back:
```bash
cd sena-backend
npm run dev
```

---

## Cómo Correr Migraciones

La base de datos original (`proyecto_formativo..sql`) se carga dinámicamente al crear el contenedor Docker MySQL.

A nivel backend, las migraciones se controlan a través de Knex.
Para ejecutarlas manualmente puedes ir al directorio `sena-backend`:

```bash
cd sena-backend
npx knex migrate:latest
```

Actualmente, el contenedor de base de datos MySQL 8 incluye la última versión del schema gracias al script inicial montado vía volumen.
