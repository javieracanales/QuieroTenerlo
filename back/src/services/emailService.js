// back/src/services/emailService.js
const { Resend } = require('resend');
const resend = new Resend(process.env.RESEND_API_KEY);

exports.enviarAlertaDisponibilidad = async (correoUsuario, nombreEvento, link) => {
    try {

        if (link) {
            const urlParts = link.split('/');
            // Obtenemos el slug (ej: bts-world-tour-2026)
            const slug = urlParts.filter(part => part !== "").pop();
            // Reemplazamos guiones por espacios y pasamos a mayúsculas
            nombreLimpio = slug.replace(/-/g, ' ').toUpperCase();
        } else {
            nombreLimpio = nombreEvento ? nombreEvento.replace(/-/g, ' ').toUpperCase() : "EVENTO";
        }

        console.log(`Enviando correo para: ${nombreLimpio}`);

        const { data, error } = await resend.emails.send({
            // CAMBIO AQUÍ: Ahora puedes usar tu propio dominio
            from: 'QuieroTenerlo <notificaciones@quierotenerlo.cl>', 
            to: correoUsuario,
            subject: `¡ENTRADAS LIBERADAS! - ${nombreEvento}`,
            html: `
                <div style="font-family: sans-serif; max-width: 600px; margin: auto; border: 2px solid #764ba2; padding: 25px; border-radius: 15px;">
                    <h1 style="color: #764ba2; text-align: center;">¡LLEGÓ EL MOMENTO!</h1>
                    <p>Hola, detectamos que las entradas para <strong>${nombreLimpio}</strong> ya están disponibles.</p>
                    <div style="text-align: center; margin: 30px 0;">
                        <a href="${link}" style="background-color: #764ba2; color: white; padding: 15px 25px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 18px;">
                            COMPRAR EN TICKETMASTER
                        </a>
                    </div>
                    <p style="font-size: 12px; color: #888; text-align: center;">Este es un aviso automático de QuieroTenerlo.cl</p>
                </div>
            `
        });

        if (error) throw new Error(error.message);
        return true;
    } catch (err) {
        console.error("[Email] Falló el envío:", err.message);
        throw err;
    }
};