const { supabase } = require('../config/supabase.js');

exports.crearSeguimiento = async (req, res) => {
    const { url, tipo, id_usuario, estadoInicial } = req.body;

    try {
        const { data, error } = await supabase
            .from('seguimiento') 
            .insert([{ 
                link: url, 
                tipo: tipo, 
                estado: estadoInicial || 'Pendiente', // Mapeo a tu columna 'estado'
                id_usuario: id_usuario 
            }])
            .select();

        if (error) {
            console.error("Error de Supabase:", error.message);
            return res.status(400).json({ success: false, error: error.message });
        }

        res.status(201).json({ success: true, data });
    } catch (error) {
        console.error("Error crítico:", error.message);
        res.status(500).json({ success: false, error: error.message });
    }
};