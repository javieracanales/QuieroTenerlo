// src/App.js
import React from 'react';
import Home from './pages/home.js'; 
import './App.css'; 

function App() {
    return (
        <div className="App">
            {/* La Nav Bar siempre está presente */}
            <nav className="navbar">
                <div className="nav-container">
                    <div className="nav-links">
                        <a href="#login" className="nav-item">Iniciar Sesión</a>
                    </div>
                </div>
            </nav>

            {/* Aquí cargarán las diferentes ventanas/páginas */}
            <Home /> 
        </div>
    );
}

export default App;