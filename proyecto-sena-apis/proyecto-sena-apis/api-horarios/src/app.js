const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { errorHandler, notFound } = require('./middlewares/error.middleware');

const app = express();

// =====================================================
// MIDDLEWARES GLOBALES
// =====================================================

app.use(cors({
  origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : '*',
  credentials: true
}));

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =====================================================
// RUTA DE PRUEBA
// =====================================================

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '⏰ API Horarios SENA - Sistema Completo',
    version: '1.0.0',
    apiPrincipal: process.env.API_PRINCIPAL_URL,
    tablas: 3,
    endpoints: {
      horarios: '/api/horarios',
      asignacionesInstructores: '/api/asignaciones-instructores',
      asignacionesAprendices: '/api/asignaciones-aprendices'
    },
    caracteristicas: [
      'Consume API Principal automáticamente',
      'Valida cursos y ambientes',
      'Valida instructores y aprendices',
      'Enriquece datos con información completa'
    ]
  });
});

// =====================================================
// RUTAS DE LA API
// =====================================================

const horarioRoutes = require('./routes/horario.routes');
const asignacionInstructorRoutes = require('./routes/asignacionInstructor.routes');
const asignacionAprendizRoutes = require('./routes/asignacionAprendiz.routes');

app.use('/api/horarios', horarioRoutes);
app.use('/api/asignaciones-instructores', asignacionInstructorRoutes);
app.use('/api/asignaciones-aprendices', asignacionAprendizRoutes);

// =====================================================
// MANEJO DE ERRORES
// =====================================================

app.use(notFound);
app.use(errorHandler);

module.exports = app;