// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/home.js'; 
import Login from './pages/login';
import './App.css'; 

function App() {
    return (
        <Router>
            <div className="App">
                {/* La Nav Bar siempre está presente */}
                <nav className="navbar">
                    <div className="nav-container">
                        <div className="nav-links">
                        <Link to="/login" className="nav-item">Iniciar Sesión</Link>
                        </div>
                    </div>
                </nav>

                {/* Contenedor dinámico de páginas */}
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;