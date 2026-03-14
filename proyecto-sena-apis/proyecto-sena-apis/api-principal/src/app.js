const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { errorHandler, notFound } = require('./middlewares/error.middleware');

const app = express();


app.use(cors({
  origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : '*',
  credentials: true
}));

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));



app.get('/', (req, res) => {
  res.json({
    success: true,
    message: ' API Proyecto Formativo SENA - Sistema Completo',
    version: '1.0.0',
    tablas: 18,
    endpoints: {
      auth: '/api/auth',
      personas: '/api/personas',
      cursos: '/api/cursos',
      ambientes: '/api/ambientes',
      programas: '/api/programas',
      matriculas: '/api/matriculas',
      departamentos: '/api/departamentos',
      municipios: '/api/municipios',
      centrosFormacion: '/api/centros-formacion',
      sedes: '/api/sedes',
      areas: '/api/areas',
      roles: '/api/roles',
      usuarios: '/api/usuarios',
      aplicativos: '/api/aplicativos',
      modulos: '/api/modulos',
      servicios: '/api/servicios',
      permisos: '/api/permisos'
    }
  });
});



// Autenticación
const authRoutes = require('./routes/auth.routes');
app.use('/api/auth', authRoutes);

// Personas y cursos
const personaRoutes = require('./routes/persona.routes');
const cursoRoutes = require('./routes/curso.routes');
const ambienteRoutes = require('./routes/ambiente.routes');
const programaRoutes = require('./routes/programa.routes');
const matriculaRoutes = require('./routes/matricula.routes');

app.use('/api/personas', personaRoutes);
app.use('/api/cursos', cursoRoutes);
app.use('/api/ambientes', ambienteRoutes);
app.use('/api/programas', programaRoutes);
app.use('/api/matriculas', matriculaRoutes);

// Ubicación y estructura
const departamentoRoutes = require('./routes/departamento.routes');
const municipioRoutes = require('./routes/municipio.routes');
const centroFormacionRoutes = require('./routes/centroFormacion.routes');
const sedeRoutes = require('./routes/sede.routes');
const areaRoutes = require('./routes/area.routes');

app.use('/api/departamentos', departamentoRoutes);
app.use('/api/municipios', municipioRoutes);
app.use('/api/centros-formacion', centroFormacionRoutes);
app.use('/api/sedes', sedeRoutes);
app.use('/api/areas', areaRoutes);

// Seguridad y permisos
const rolRoutes = require('./routes/rol.routes');
const usuarioRoutes = require('./routes/usuario.routes');
const aplicativoRoutes = require('./routes/aplicativo.routes');
const moduloRoutes = require('./routes/modulo.routes');
const servicioRoutes = require('./routes/servicio.routes');
const permisoRoutes = require('./routes/permiso.routes');

app.use('/api/roles', rolRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/aplicativos', aplicativoRoutes);
app.use('/api/modulos', moduloRoutes);
app.use('/api/servicios', servicioRoutes);
app.use('/api/permisos', permisoRoutes);



app.use(notFound);
app.use(errorHandler);

module.exports = app;