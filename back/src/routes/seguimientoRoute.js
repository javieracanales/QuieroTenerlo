const express = require('express');
const router = express.Router();
const { crearSeguimiento, obtenerSeguimientosPorUsuario } = require('../controllers/seguimientoController');

router.post('/registrar', crearSeguimiento);
router.get('/usuario/:id_usuario', obtenerSeguimientosPorUsuario);

module.exports = router;