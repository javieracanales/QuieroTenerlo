const express = require('express');
const router = express.Router();
const { crearSeguimiento } = require('../controllers/seguimientoController');

router.post('/registrar', crearSeguimiento);

module.exports = router;