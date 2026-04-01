import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../assets/perfil.css';

const Perfil = () => {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    const [user, setUser] = useState(null);
    const [editMode, setEditMode] = useState(false);
    const [formData, setFormData] = useState({});
    const [profileImage, setProfileImage] = useState(null);
    const [seguimientos, setSeguimientos] = useState([]);

    useEffect(() => {
        const loggedUser = localStorage.getItem('usuario');
        if (loggedUser) {
            const parsedUser = JSON.parse(loggedUser);
            setUser(parsedUser);
            setFormData(parsedUser);
            if (parsedUser.fotoPerfil) setProfileImage(parsedUser.fotoPerfil);
            cargarSeguimientos();
        } else {
            navigate('/login'); 
        }
    }, [navigate]);

    const cargarSeguimientos = () => {
        const data = JSON.parse(localStorage.getItem('seguimientos') || '[]');
        setSeguimientos(data);
    };

    const eliminarSeguimiento = (id) => {
        const filtrados = seguimientos.filter((item) => item.id !== id);
        setSeguimientos(filtrados);
        localStorage.setItem('seguimientos', JSON.stringify(filtrados));
    };

    const handleSave = () => {
        const updatedUser = { ...user, ...formData };
        setUser(updatedUser);
        localStorage.setItem('usuario', JSON.stringify(updatedUser));
        setEditMode(false);
        alert("Datos actualizados correctamente");
    };

    if (!user) return null;

    return (
        <div className="perfil-layout">
            <div className="perfil-container">
                <div className="perfil-sidebar">
                    <div className={`perfil-avatar ${editMode ? 'editable' : ''}`} onClick={() => editMode && fileInputRef.current.click()}>
                        {profileImage ? <img src={profileImage} alt="Perfil" className="avatar-img" /> : <span className="avatar-letter">{user.nombre?.charAt(0).toUpperCase()}</span>}
                    </div>
                    <h2 className="display-name">{user.nombre}</h2>
                    <button className="edit-toggle-btn" onClick={() => setEditMode(!editMode)}>
                        {editMode ? 'Cancelar' : 'Editar Perfil'}
                    </button>
                </div>

                <div className="perfil-content">
                    {editMode ? (
                        <div className="info-grid">
                            <h1 className="section-title">Editar Información</h1>
                            <div className="info-item">
                                <label>Nombre Completo</label>
                                <input value={formData.nombre || ''} onChange={e => setFormData({...formData, nombre: e.target.value})} />
                            </div>
                            <button className="save-button" onClick={handleSave}>Guardar Cambios</button>
                        </div>
                    ) : (
                        <>
                            <h1 className="section-title">Mis Seguimientos</h1>
                            <div className="seguimientos-galeria">
                                {seguimientos.length > 0 ? (
                                    seguimientos.map((item) => (
                                        <div key={item.id} className="yt-card-seguimiento">
                                            <div className="yt-thumbnail">
                                                <span className="badge-tipo">{item.tipo}</span>
                                                <span className="icon-display">{item.tipo === 'evento' ? '🎫' : '📦'}</span>
                                            </div>
                                            <div className="yt-details">
                                                <h4 className="yt-title">Seguimiento {item.tipo}</h4>
                                                <p className="yt-status">Estado: <strong>{item.estado}</strong></p>
                                                <div className="yt-card-actions">
                                                    <a href={item.link} target="_blank" rel="noreferrer" className="yt-link">Ver Link</a>
                                                    <button className="btn-delete-yt" onClick={() => eliminarSeguimiento(item.id)}>🗑️</button>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="no-data">Aún no tienes seguimientos activos.</p>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Perfil;