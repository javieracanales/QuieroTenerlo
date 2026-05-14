const db = require('../config/db.js');
const bcrypt = require('bcrypt');

exports.registrarUsuario = async (req, res) => {
    let conn; // Definimos la conexión fuera para poder cerrarla
    console.log("llego al userController..."); // Log para verificar los datos
    try {
        const { nombre, correo_electronico, contrasena, telefono } = req.body;
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(contrasena, saltRounds);

        const sql = `INSERT INTO usuario (nombre, correo_electronico, contrasena, telefono) 
                     VALUES (?, ?, ?, ?)`;
        
        // Ejecutamos la query
        const result = await db.query(sql, [nombre, correo_electronico, hashedPassword, telefono]);

        // IMPORTANTE: Responder con éxito ANTES de cualquier otra cosa
        return res.status(201).json({
            success: true,
            message: "Usuario registrado con éxito",
            data: { 
                id: Number(result.insertId), // MariaDB a veces devuelve BigInt, mejor convertir a Number
                nombre: nombre,
                correo_electronico: correo_electronico
            }
        });

    } catch (error) {
        console.error("Error en el registro:", error);
        // Evitamos enviar el error 500 si es un problema de datos (como correo duplicado)
        const status = error.code === 'ER_DUP_ENTRY' ? 400 : 500;
        return res.status(status).json({ 
            success: false, 
            message: error.code === 'ER_DUP_ENTRY' ? "El correo ya existe" : "Error interno del servidor" 
        });
    }
};

exports.loginUsuario = async (req, res) => {
    const { correo_electronico, contrasena } = req.body;

    try {
        // 1. Buscar usuario en la base de datos
        const rows = await db.query(
            'SELECT * FROM usuario WHERE correo_electronico = ?', 
            [correo_electronico]
        );

        if (rows.length === 0) {
            return res.status(401).json({ success: false, message: "Usuario no encontrado" });
        }

        const usuario = rows[0];

        // 2. Comparar contraseña encriptada
        const match = await bcrypt.compare(contrasena, usuario.contrasena);

        if (!match) {
            return res.status(401).json({ success: false, message: "Contraseña incorrecta" });
        }

        // 3. Responder con los datos (sin la contraseña por seguridad)
        res.json({
            success: true,
            message: "Inicio de sesión exitoso",
            data: {
                id: usuario.id,
                nombre: usuario.nombre,
                correo_electronico: usuario.correo_electronico,
                telefono: usuario.telefono
            }
        });

    } catch (error) {
        res.status(500).json({ success: false, message: "Error en el servidor", error: error.message });
    }
};