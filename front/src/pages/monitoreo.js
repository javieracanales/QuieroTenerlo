import React, { useState } from 'react';
import axios from 'axios';
import '../assets/monitoreo.css';

const Monitoreo = () => {
    const [url, setUrl] = useState('');
    const [mensaje, setMensaje] = useState(null);
    const [productoEncontrado, setProductoEncontrado] = useState(null);

    const manejarBusqueda = () => {
        if (!url) return;

        // Simulación lógica de disponibilidad [cite: 109]
        const disponible = Math.random() > 0.5; 
        
        if (disponible) {
            setMensaje("El producto ya se encuentra disponible actualmente, pero si quieres una actualización del estado de este, agrégalo.");
        } else {
            setMensaje("El producto no está disponible. Haz clic en 'Añadir seguimiento' para avisarte cuando vuelva.");
        }
        
        setProductoEncontrado({
            link: url,
            estado: disponible ? 'Disponible' : 'Sin Stock'
        });
    };

  // Importa el servicio si prefieres, o corrige la URL directa:
const añadirSeguimiento = async () => {
    const userString = localStorage.getItem('usuario');
    if (!userString) return alert("Debes iniciar sesión");

    const parsedUser = JSON.parse(userString);

    try {
        // CORRECCIÓN: Puerto 3001 y propiedad 'tipo' en lugar de 'origen'
        const response = await axios.post('http://localhost:3001/api/seguimientos/registrar', {
            url: url,
            tipo: 'monitoreo', // Se cambió 'origen' por 'tipo' para que coincida con el controller
            id_usuario: parsedUser.id,
            estadoInicial: productoEncontrado.estado
        });

        if (response.data.success) {
            alert("Producto añadido a tu perfil con éxito.");
            setMensaje(null);
            setUrl('');
        }
    } catch (error) {
        console.error(error);
        alert("Error al registrar el monitoreo en el servidor.");
    }
};

    return (
        <div className="monitoreo-layout">
            <div className="search-section">
                <div className="yt-search-container">
                    <input 
                        type="text" 
                        placeholder="Pega el link de Ripley, Falabella o Paris aquí..." 
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className="yt-search-input"
                    />
                    <button onClick={manejarBusqueda} className="yt-search-btn">
                        🔍
                    </button>
                </div>
            </div>

            {mensaje && (
                <div className="resultado-container">
                    <p className="mensaje-validacion">{mensaje}</p>
                    <button className="btn-seguimiento" onClick={añadirSeguimiento}>
                        Añadir seguimiento
                    </button>
                </div>
            )}
        </div>
    );
};

export default Monitoreo;