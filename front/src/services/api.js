const BASE_URL = 'http://localhost:3001/api';

export const login = async (credentials) => {
    // Usamos BASE_URL para ser consistentes
    const response = await fetch(`${BASE_URL}/usuarios/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
    });
    return response.json();
};

export const register = async (userData) => {
    const response = await fetch(`${BASE_URL}/usuarios/registrar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
    });
    return response.json();
};

export const getSeguimientos = async (idUsuario) => {
    const response = await fetch(`${BASE_URL}/seguimientos/usuario/${idUsuario}`);
    return response.json();
};