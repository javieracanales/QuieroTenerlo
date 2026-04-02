import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSeguimientos, getImagenEvento } from '../services/api'; 
import '../assets/perfil.css';

// --- SUB-COMPONENTE PARA CADA TARJETA ---
const TarjetaSeguimiento = ({ item, formatearNombre, eliminar }) => {
    const [thumbnail, setThumbnail] = useState(null);
    const [cargandoImagen, setCargandoImagen] = useState(true);

    useEffect(() => {
        const cargarImagen = async () => {
            if (item.link && item.tipo === 'evento') {
                try {
                    const response = await getImagenEvento(item.link);
                    if (response.success && response.imagenUrl) {
                        setThumbnail(response.imagenUrl);
                    }
                } catch (error) {
                    console.error("Error cargando imagen:", error);
                } finally {
                    setCargandoImagen(false);
                }
            } else {
                setCargandoImagen(false);
            }
        };
        cargarImagen();
    }, [item.link, item.tipo]);

    return (
        <div className="yt-card-seguimiento">
            <div className={`yt-thumbnail ${cargandoImagen ? 'loading' : ''}`}>
                {thumbnail ? (
                    <img src={thumbnail} alt="Evento" className="thumbnail-img" />
                ) : (
                    <span className="icon-display">{item.tipo === 'evento' ? '🎫' : '📦'}</span>
                )}
                <span className="badge-tipo">{item.tipo}</span>
            </div>
            <div className="yt-details">
                <h4 className="yt-title">{formatearNombre(item.link)}</h4>
                <p className="yt-status">Estado: <strong>{item.estado}</strong></p>
                <div className="yt-card-actions">
                    <a href={item.link} target="_blank" rel="noreferrer" className="yt-link">Ver Link</a>
                    <button className="btn-delete-yt" onClick={() => eliminar(item.id)}>🗑️</button>
                </div>
            </div>
        </div>
    );
};

// --- COMPONENTE PRINCIPAL ---
const Perfil = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [seguimientos, setSeguimientos] = useState([]);

    useEffect(() => {
        const loggedUser = localStorage.getItem('usuario');
        if (loggedUser) {
            const parsedUser = JSON.parse(loggedUser);
            setUser(parsedUser);
            cargarSeguimientosDesdeBD(parsedUser.id);
        } else {
            navigate('/login'); 
        }
    }, [navigate]);

    const cargarSeguimientosDesdeBD = async (idUsuario) => {
        try {
            const response = await getSeguimientos(idUsuario);
            if (response.success) {
                setSeguimientos(response.data || []);
            }
        } catch (error) {
            console.error("Error de conexión:", error);
        }
    };

    const formatearNombreEvento = (url) => {
        if (!url) return "Evento";
        try {
            const urlObj = new URL(url);
            const slug = urlObj.pathname.split('/').filter(s => s).pop();
            return slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        } catch (e) {
            return "Ver Seguimiento";
        }
    };

    const eliminarSeguimiento = (id) => {
        setSeguimientos(prev => prev.filter(item => item.id !== id));
    };

    if (!user) return null;

    return (
        <div className="perfil-layout">
            <div className="perfil-main-wrapper">
                
                {/* LADO IZQUIERDO: Información del Usuario (Recuadro Transparente) */}
                <aside className="perfil-sidebar-container">
                    <div className="perfil-card-info">
                        <div className="perfil-avatar">
                            <span className="avatar-letter">{user.nombre?.charAt(0).toUpperCase()}</span>
                        </div>
                        <h2 className="display-name">{user.nombre}</h2>
                        <p className="user-email">{user.email || 'Usuario de QuieroTenerlo'}</p>
                        <div className="sidebar-stats">
                            <div className="stat-item">
                                <strong>{seguimientos.length}</strong>
                                <span>Seguimientos</span>
                            </div>
                        </div>
                        <button className="edit-btn">Editar Perfil</button>
                    </div>
                </aside>

                {/* LADO DERECHO: Galería de Seguimientos (Sin recuadro) */}
                <main className="perfil-content-area">
                    <header className="content-header">
                        <h1 className="section-title">Mis Seguimientos</h1>
                    </header>
                    
                    <div className="seguimientos-galeria">
                        {seguimientos.length > 0 ? (
                            seguimientos.map((item) => (
                                <TarjetaSeguimiento 
                                    key={item.id} 
                                    item={item} 
                                    formatearNombre={formatearNombreEvento}
                                    eliminar={eliminarSeguimiento}
                                />
                            ))
                        ) : (
                            <div className="no-data-container">
                                <p className="no-data">Aún no tienes seguimientos activos.</p>
                            </div>
                        )}
                    </div>
                </main>

            </div>
        </div>
    );
};

export default Perfil;