import React, { useState } from 'react';
import { login, register } from '../services/api'; 
import '../assets/login.css';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [confirmarContrasena, setConfirmarContrasena] = useState('');
    const [errores, setErrores] = useState({}); // Estado para manejar errores visuales
    const [formData, setFormData] = useState({
        nombre: '',
        correo_electronico: '',
        contrasena: '',
        telefono: ''
    });

    const validarFormulario = () => {
        let nuevosErrores = {};
        const { contrasena } = formData;
        
        if (contrasena.length < 5) {
            nuevosErrores.contrasena = "Mínimo 5 caracteres.";
        }

        const tieneCaracterEspecial = /[!@#$%^&*(),.?":{}|<>]/.test(contrasena);
        if (!tieneCaracterEspecial) {
            nuevosErrores.contrasena = (nuevosErrores.contrasena || "") + " Debe incluir un carácter especial.";
        }

        if (contrasena !== confirmarContrasena) {
            nuevosErrores.confirmar = "Las contraseñas no coinciden.";
        }

        setErrores(nuevosErrores);
        return Object.keys(nuevosErrores).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrores({}); // Limpiar errores previos

        if (!isLogin && !validarFormulario()) return;

        try {
            const result = isLogin ? await login(formData) : await register(formData);
            if (result.success || (result.data && !isLogin)) {
                alert(isLogin ? "¡Bienvenido!" : "Usuario registrado con éxito");
            } else {
                setErrores({ general: result.message || "Credenciales incorrectas" });
            }
        } catch (error) {
            setErrores({ general: "Error de conexión con el servidor." });
        }
    };

    return (
        <div className="login-layout">
            <h1 className="login-title">{isLogin ? 'Acceder' : 'Crear Cuenta'}</h1>
            <form className="login-card" onSubmit={handleSubmit}>
                {!isLogin && (
                    <>
                        <div className="input-group">
                            <label>Nombre Completo</label>
                            <input type="text" onChange={e => setFormData({...formData, nombre: e.target.value})} required />
                        </div>
                        <div className="input-group">
                            <label>Teléfono</label>
                            <input type="tel" placeholder="+56 9..." onChange={e => setFormData({...formData, telefono: e.target.value})} />
                        </div>
                    </>
                )}
                
                <div className="input-group">
                    <label>Correo Electrónico</label>
                    <input type="email" onChange={e => setFormData({...formData, correo_electronico: e.target.value})} required />
                </div>
                
                <div className="input-group">
                    <label>Contraseña</label>
                    <input 
                        type="password" 
                        className={errores.contrasena ? "input-error" : ""}
                        onChange={e => setFormData({...formData, contrasena: e.target.value})} 
                        required 
                    />
                    {errores.contrasena && <span className="error-text">{errores.contrasena}</span>}
                </div>

                {!isLogin && (
                    <div className="input-group">
                        <label>Repetir Contraseña</label>
                        <input 
                            type="password" 
                            className={errores.confirmar ? "input-error" : ""}
                            onChange={e => setConfirmarContrasena(e.target.value)} 
                            required 
                        />
                        {errores.confirmar && <span className="error-text">{errores.confirmar}</span>}
                    </div>
                )}

                {errores.general && <p className="error-text central">{errores.general}</p>}

                <button className="login-button" type="submit">
                    {isLogin ? 'Entrar' : 'Registrarse'}
                </button>
                
                <div className="toggle-container">
                    <button type="button" className="toggle-button" onClick={() => {setIsLogin(!isLogin); setErrores({});}}>
                        {isLogin ? 'Regístrate aquí' : 'Inicia sesión'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Login;