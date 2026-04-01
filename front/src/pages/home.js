// src/pages/home.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../assets/home.css';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="home-layout">
            <h1 className="main-title">¡Bienvenido a quiero tenerlo!</h1>
            <p className="main-description">
                Para comenzar haz click sobre cualquiera de nuestros servicios.
            </p>
            
            <div className="cards-container">
               <button className="service-card" onClick={() => navigate('/monitoreo')}>
                    <div className="card-text-content">
                        <h3>Monitoreo de Stock</h3>
                        <p>Revisa Ripley, Falabella y Paris en tiempo real.</p>
                    </div>
                </button>

                <button className="service-card"  onClick={() => navigate('/eventos')}>
                    <div className="card-text-content">
                        <h3>Alarmas de Eventos</h3>
                        <p>Configura recordatorios y alertas para no perderte nada.</p>
                    </div>
                </button>
            </div>
        </div>
    );
};

export default Home;