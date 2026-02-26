const { supabase } = require('../config/supabase.js');

exports.registrarUsuario = async (req, res) => {
    const { nombre, correo_electronico, contrasena, telefono } = req.body;
    
    try {
        const { data, error } = await supabase
            .from('usuario')
            .insert([{ nombre, correo_electronico, contrasena, telefono }])
            .select();

        if (error) throw error;
        res.status(201).json({ success: true, data });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

exports.loginUsuario = async (req, res) => {
    const { correo_electronico, contrasena } = req.body;

    try {
        const { data, error } = await supabase
            .from('usuario')
            .select('*')
            .eq('correo_electronico', correo_electronico)
            .eq('contrasena', contrasena)
            .single();

        if (error || !data) return res.status(401).json({ message: "Credenciales inválidas" });
        
        res.status(200).json({ success: true, user: data });
    } catch (error) {
        res.status(500).json({ message: "Error en el servidor" });
    }
};