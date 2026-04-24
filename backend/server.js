const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Importar modelo y rutas
const Superhero = require('./models/Superhero');
const superheroesRouter = require('./routes/superheroes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Configuración de MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://admin:admin@localhost:27017/superheroes?authSource=admin';

// Conectar a MongoDB
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ Conectado a MongoDB correctamente');
})
.catch(err => {
  console.error('❌ Error de conexión a MongoDB:', err);
  process.exit(1);
});

// Ruta de salud
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    status: 'OK',
    message: '🦸 Backend de Superhéroes activo',
    mongodb: mongoose.connection.readyState === 1 ? 'Conectado' : 'Desconectado',
  });
});

// Registrar rutas de superhéroes
app.use('/api/superheroes', superheroesRouter);

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada',
    path: req.path,
    method: req.method,
  });
});

// Manejo global de errores
app.use((err, req, res, next) => {
  console.error('Error global:', err);
  res.status(err.status || 500).json({
    success: false,
    message: 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Error desconocido',
  });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en puerto ${PORT}`);
  console.log(`📡 API disponible en http://localhost:${PORT}`);
  console.log(`🔍 Documentación en http://localhost:${PORT}/api/docs`);
});
