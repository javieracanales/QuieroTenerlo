const express = require('express');
const router = express.Router();
const scraperController = require('../controllers/scraperController');

// Asegúrate de que los nombres coincidan exactamente con los exports del controlador
router.get('/imagen', scraperController.obtenerImagenEvento);
router.get('/disponibilidad', scraperController.verificarDisponibilidad);

module.exports = router;