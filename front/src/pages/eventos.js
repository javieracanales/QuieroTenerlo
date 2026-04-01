import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; 
import '../assets/eventos.css';

const Eventos = () => {
    const [urlEvent, setUrlEvent] = useState('');
    const navigate = useNavigate();

    const esLinkValido = (url) => /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/.test(url);

    const manejarValidacionEvento = async () => {
        if (!esLinkValido(urlEvent)) return alert("Por favor, ingresa un link válido.");

        const userString = localStorage.getItem('usuario');
        if (!userString) {
            if (window.confirm("Debes iniciar sesión para guardar. ¿Ir al Login?")) navigate('/login');
            return;
        }

        const parsedUser = JSON.parse(userString);

        try {
            // Usamos el puerto 3001 que tienes en tu .env
            const response = await axios.post('http://localhost:3001/api/seguimientos/registrar', {
                url: urlEvent,
                tipo: 'evento', 
                id_usuario: parsedUser.id,
                estadoInicial: 'Esperando Venta'
            });

            if (response.data.success) {
                alert("¡Evento guardado exitosamente!");
                setUrlEvent('');
            }
        } catch (error) {
            console.error("Error capturado:", error);
            const msg = error.response?.data?.error || "Error al conectar con el servidor";
            alert("Error: " + msg);
        }
    };

    return (
        <div className="alarmas-layout">
            <div className="alarmas-header">
                <h1 className="title-page">Alarmas de Eventos</h1>
                <p className="description-page">Te avisamos cuando habiliten el botón de compra.</p>
            </div>
            <div className="search-section-event">
                <div className="yt-search-container-event">
                    <input 
                        type="text" 
                        placeholder="Pega el link del evento..." 
                        value={urlEvent} 
                        onChange={(e) => setUrlEvent(e.target.value)} 
                        className="yt-search-input-event" 
                    />
                    <button onClick={manejarValidacionEvento} className="yt-search-btn-event">🔔</button>
                </div>
            </div>
        </div>
    );
};

export default Eventos;