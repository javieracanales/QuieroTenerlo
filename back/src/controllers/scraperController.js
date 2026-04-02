const axios = require('axios');
const cheerio = require('cheerio');
const { supabase } = require('../config/supabase.js');

const SCRAPE_DO_TOKEN = process.env.SCRAPE_DO_TOKEN;

exports.obtenerImagenEvento = async (req, res) => {
    const { url } = req.query;
    if (!url) return res.status(400).json({ error: 'URL requerida' });
    try {
        const targetUrl = `https://api.scrape.do?token=${SCRAPE_DO_TOKEN}&url=${encodeURIComponent(url)}`;
        const { data: html } = await axios.get(targetUrl);
        const $ = cheerio.load(html);
        const imagenUrl = $('meta[property="og:image"]').attr('content') || 
                          $('meta[name="twitter:image"]').attr('content');
        res.json({ success: true, imagenUrl });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

exports.verificarDisponibilidad = async (req, res) => {
    const { id, url, selector } = req.query;
    const cambio = await exports.verificarYActualizarEstado(id, url, selector || '.tm-button-buy');
    res.json({ success: true, disponible: cambio });
};

exports.verificarYActualizarEstado = async (idSeguimiento, url, selector) => {
    try {
        const targetUrl = `https://api.scrape.do?token=${SCRAPE_DO_TOKEN}&url=${encodeURIComponent(url)}&render=true`;
        const { data: html } = await axios.get(targetUrl);
        const $ = cheerio.load(html);
        const boton = $(selector);
        
        // El botón es válido si existe y no tiene atributos de deshabilitado
        const disponible = boton.length > 0 && 
                           !boton.attr('disabled') && 
                           !boton.hasClass('disabled') && 
                           !boton.hasClass('is-disabled');

        if (disponible) {
            await supabase.from('seguimiento').update({ estado: 'Disponible' }).eq('id', idSeguimiento);
            return true;
        }
        return false;
    } catch (error) {
        console.error(`Error de scraping para ID ${idSeguimiento}:`, error.message);
        return false;
    }
};