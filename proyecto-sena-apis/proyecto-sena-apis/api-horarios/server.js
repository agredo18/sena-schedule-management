require('dotenv').config();
const app = require('./src/app');
const { testConnection } = require('./src/config/database');

const PORT = process.env.PORT || 3001;

// =====================================================
// INICIAR SERVIDOR
// =====================================================

const startServer = async () => {
  try {
    // Probar conexión a la base de datos
    const dbConnected = await testConnection();

    if (!dbConnected) {
      console.error('❌ No se pudo conectar a la base de datos');
      console.error('💡 Verifica que XAMPP esté corriendo y que la base de datos exista');
      process.exit(1);
    }

    // Iniciar servidor
    app.listen(PORT, () => {
      console.log('='.repeat(50));
      console.log('⏰ API HORARIOS SENA');
      console.log('='.repeat(50));
      console.log(`✅ Servidor corriendo en: http://localhost:${PORT}`);
      console.log(`📊 Base de datos: ${process.env.DB_NAME}`);
      console.log(`🔗 API Principal: ${process.env.API_PRINCIPAL_URL}`);
      console.log(`🌍 Entorno: ${process.env.NODE_ENV}`);
      console.log('='.repeat(50));
      console.log('\n📖 Rutas disponibles:');
      console.log(`   GET    http://localhost:${PORT}/api/horarios`);
      console.log(`   POST   http://localhost:${PORT}/api/horarios`);
      console.log(`   GET    http://localhost:${PORT}/api/asignaciones-instructores`);
      console.log(`   GET    http://localhost:${PORT}/api/asignaciones-aprendices`);
      console.log('='.repeat(50));
    });

  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error);
    process.exit(1);
  }
};

// Manejar errores no capturados
process.on('unhandledRejection', (err) => {
  console.error('❌ Error no manejado:', err);
  process.exit(1);
});

// Iniciar
startServer();
