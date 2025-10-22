const express = require('express');
const router = express.Router();
const { obtenerTareas, crearTarea, actualizarTarea, eliminarTarea } = require('../controladores/controladorTareas');

router.get('/', obtenerTareas);

router.post('/', crearTarea)

router.put('/', actualizarTarea)

router.delete('/:id', eliminarTarea);

module.exports = router;