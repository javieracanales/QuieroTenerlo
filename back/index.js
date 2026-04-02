const express = require('express');
const cors = require('cors');
const cron = require('node-cron');
const dotenv = require('dotenv');
dotenv.config();

// 1. Importación de las Rutas
const userRoutes = require('./src/routes/userRoute');
const seguimientoRoute = require('./src/routes/seguimientoRoute');
const scraperRoute = require('./src/routes/scraperRoute');

// 2. Importación de funciones necesarias para el CRON (Monitoreo)
const { verificarYActualizarEstado } = require('./src/controllers/scraperController');
const { enviarAlertaDisponibilidad } = require('./src/services/emailService');
const { supabase } = require('./src/config/supabase.js');

const app = express();
app.use(cors());
app.use(express.json());

// 3. VINCULACIÓN DE RUTAS (Aquí es donde se conecta el Frontend con tus Controllers)
// Estas rutas deben coincidir con lo que tus archivos en /routes exportan
app.use('/api/usuarios', userRoutes);
app.use('/api/seguimientos', seguimientoRoute);
app.use('/api/scrape', scraperRoute);

// 4. LÓGICA DE MONITOREO (CRON JOB)
// Esta parte corre en segundo plano sin afectar al Login ni a los Eventos
cron.schedule('* * * * *', async () => {
    console.log('--- [MONITOREO] Revisando disponibilidad ---');
    
    try {
        const { data: pendientes, error } = await supabase
            .from('seguimiento')
            .select('*')
            .eq('estado', 'Esperando Venta');

        if (error || !pendientes || pendientes.length === 0) return;

        for (const item of pendientes) {
            // Usamos 'body' para que tu prueba actual funcione de inmediato
            const seLibero = await verificarYActualizarEstado(item.id, item.link, 'body');
            
            if (seLibero) {
                // Buscamos el correo en la tabla 'usuario' campo 'correo_electronico'
                const { data: user } = await supabase
                    .from('usuario')
                    .select('correo_electronico')
                    .eq('id', item.id_usuario)
                    .single();

                if (user?.correo_electronico) {
                    try {
                        await enviarAlertaDisponibilidad(user.correo_electronico, item.nombre || "Evento Monitoreado", item.link);
                        console.log(`>>> ALERTA ENVIADA A ${user.correo_electronico}`);
                    } catch (errEmail) {
                        console.error("Error al enviar correo:", errEmail.message);
                    }
                }
            }
        }
    } catch (err) {
        console.error('Error en el ciclo de monitoreo:', err.message);
    }
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`==========================================`);
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
    console.log(`Login y Seguimientos conectados con Controllers`);
    console.log(`==========================================`);
});