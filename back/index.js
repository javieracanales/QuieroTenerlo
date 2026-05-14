const express = require('express');
const cors = require('cors');
const cron = require('node-cron');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(cors({
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));
app.use(express.json());

// 1. Importación de las Rutas
const userRoutes = require('./src/routes/userRoute');
const seguimientoRoute = require('./src/routes/seguimientoRoute');
const scraperRoute = require('./src/routes/scraperRoute');

// 2. Importación de funciones necesarias para el CRON (Monitoreo)
const { verificarYActualizarEstado } = require('./src/controllers/scraperController');
const { enviarAlertaDisponibilidad } = require('./src/services/emailService');

// 3. VINCULACIÓN DE RUTAS (Aquí es donde se conecta el Frontend con tus Controllers)
app.use('/api/usuarios', userRoutes);
app.use('/api/seguimientos', seguimientoRoute);
app.use('/api/scrape', scraperRoute);

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`==========================================`);
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
    console.log(`==========================================`);
});