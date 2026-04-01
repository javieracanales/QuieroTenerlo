// front/src/pages/login.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Para la redirección
import { login, register } from '../services/api'; 
import '../assets/login.css';

const Login = () => {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);
    const [confirmarContrasena, setConfirmarContrasena] = useState('');
    const [errores, setErrores] = useState({});
    const [formData, setFormData] = useState({
        nombre: '',
        correo_electronico: '',
        contrasena: '',
        telefono: ''
    });

    const validarFormulario = () => {
        let nuevosErrores = {};
        const { contrasena } = formData;
        
        // 1. Validar largo mínimo
        if (contrasena.length < 5) {
            nuevosErrores.contrasena = "Mínimo 5 caracteres.";
        }

        // 2. NUEVA VALIDACIÓN: Debe incluir al menos un número
        const tieneNumero = /\d/.test(contrasena);
        if (!tieneNumero) {
            nuevosErrores.contrasena = (nuevosErrores.contrasena || "") + " Debe incluir un número.";
        }

        // 3. Validar que las contraseñas coincidan (solo en registro)
        if (contrasena !== confirmarContrasena) {
            nuevosErrores.confirmar = "Las contraseñas no coinciden.";
        }

        setErrores(nuevosErrores);
        return Object.keys(nuevosErrores).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrores({}); // Limpiar errores visuales al intentar enviar

        // Validamos solo si es un registro
        if (!isLogin && !validarFormulario()) return;

        try {
            const result = isLogin ? await login(formData) : await register(formData);

            if (result.success || (result.data && !isLogin)) {
                // Guardamos los datos del usuario en localStorage para el Perfil
                const userToSave = isLogin ? result.user : (result.data ? result.data[0] : formData);
                localStorage.setItem('usuario', JSON.stringify(userToSave));
                
                // Redireccionamos a la página de perfil
                navigate('/perfil');
            } else {
                // Mostramos el error del servidor debajo del botón
                setErrores({ general: result.message || "Credenciales incorrectas" });
            }
        } catch (error) {
            setErrores({ general: "Error de conexión con el servidor (Puerto 3001)." });
        }
    };

    return (
        <div className="login-layout">
            <h1 className="login-title">{isLogin ? 'Acceder' : 'Crear Cuenta'}</h1>
            <p className="login-description">
                {isLogin ? 'Ingresa tus credenciales para gestionar tus alertas.' : 'Regístrate para monitorear stock en tiempo real.'}
            </p>

            <form className="login-card" onSubmit={handleSubmit}>
                {!isLogin && (
                    <>
                        <div className="input-group">
                            <label>Nombre Completo</label>
                            <input 
                                type="text" 
                                required 
                                onChange={e => setFormData({...formData, nombre: e.target.value})} 
                                placeholder="Ej: Juan Pérez"
                            />
                        </div>
                        <div className="input-group">
                            <label>Teléfono</label>
                            <input 
                                type="tel" 
                                onChange={e => setFormData({...formData, telefono: e.target.value})} 
                                placeholder="+56 9 1234 5678"
                            />
                        </div>
                    </>
                )}

                <div className="input-group">
                    <label>Correo Electrónico</label>
                    <input 
                        type="email" 
                        required 
                        onChange={e => setFormData({...formData, correo_electronico: e.target.value})} 
                        placeholder="ejemplo@correo.cl"
                    />
                </div>
                
                <div className="input-group">
                    <label>Contraseña</label>
                    <input 
                        type="password" 
                        required 
                        className={errores.contrasena ? "input-error" : ""}
                        onChange={e => setFormData({...formData, contrasena: e.target.value})} 
                        placeholder="Mín. 5 caracteres y un número"
                    />
                    {errores.contrasena && <span className="error-text">{errores.contrasena}</span>}
                </div>

                {!isLogin && (
                    <div className="input-group">
                        <label>Repetir Contraseña</label>
                        <input 
                            type="password" 
                            required 
                            className={errores.confirmar ? "input-error" : ""}
                            onChange={e => setConfirmarContrasena(e.target.value)} 
                            placeholder="Confirma tu contraseña"
                        />
                        {errores.confirmar && <span className="error-text">{errores.confirmar}</span>}
                    </div>
                )}

                {/* Error general que aparece si falla el login/registro en el servidor */}
                {errores.general && <p className="error-text central">{errores.general}</p>}

                <button className="login-button" type="submit">
                    {isLogin ? 'Entrar' : 'Registrarse'}
                </button>

                <div className="toggle-container">
                    <p className="toggle-text">{isLogin ? '¿No tienes cuenta?' : '¿Ya tienes una cuenta?'}</p>
                    <button 
                        type="button" 
                        className="toggle-button" 
                        onClick={() => {
                            setIsLogin(!isLogin);
                            setErrores({}); // Limpia errores al cambiar de modo
                        }}
                    >
                        {isLogin ? 'Regístrate aquí' : 'Inicia sesión'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Login;