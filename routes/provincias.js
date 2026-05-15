const express = require('express');
const router = express.Router();
const { obtenerDatos, obtenerDatoPorId, addData, updateData, deleteData } = require('../controllers/provinciasController');

// Ruta para obtener todas las provincias
router.get('/', obtenerDatos);

// Ruta para obtener una provincia por ID (opcional, si deseas implementarlo)
router.get('/:id', obtenerDatoPorId);

// añadir una provincia
router.post('/', addData);

// actualizar una provincia
router.put('/:id', updateData);

router.delete('/:id', deleteData);

module.exports = router;