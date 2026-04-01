// src/App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Home from './pages/home';
import Login from './pages/login';
import Perfil from './pages/perfil';
import Monitoreo from './pages/monitoreo';
import Eventos from './pages/eventos';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // Función para verificar la sesión
    const checkUserSession = () => {
        const user = localStorage.getItem('usuario');
        setIsLoggedIn(!!user);
    };

    useEffect(() => {
        checkUserSession();
        // Escuchar cambios en el almacenamiento para actualizar la nav en tiempo real
        window.addEventListener('storage', checkUserSession);
        return () => window.removeEventListener('storage', checkUserSession);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('usuario');
        setIsLoggedIn(false);
        window.location.href = '/login'; // Redirección limpia
    };

    return (
        <Router>
            <div className="App">
                <nav className="navbar">
                    <div className="nav-container">
                        <div className="nav-links">
                            {isLoggedIn ? (
                                <>
                                    <Link to="/" className="nav-item">Inicio</Link>
                                    <Link to="/eventos" className="nav-item">Eventos</Link>
                                    <Link to="/monitoreo" className="nav-item">Retail</Link>
                                    <Link to="/perfil" className="nav-item">Mi Perfil</Link>
                                    <button onClick={handleLogout} className="nav-item btn-logout">Cerrar Sesión</button>
                                </>
                            ) : (
                                <>
                                    <Link to="/" className="nav-item">Inicio</Link>
                                    <Link to="/login" className="nav-item">Iniciar Sesión</Link>
                                </>
                            )}
                        </div>
                    </div>
                </nav>

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/perfil" element={<Perfil />} />
                    <Route path="/monitoreo" element={<Monitoreo />} />
                    <Route path="/eventos" element={<Eventos />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;