//const { json } = require("express");
const asyncHandler = require('express-async-handler');

const obtenerTareas = ( req, res) => {
    res.status(200).json({ mensaje: 'Obtener todas las tareas'});
};

const crearTarea = (req, res) => {
    if(!req.body || !req.body.texto){
        res.status(400).json({ mensaje: 'Por favor introduzca una tarea' });
    }

    //console.log(req.body);
    res.status(200).json({ mensaje: 'Crear Tarea' });
};

const actualizarTarea = asyncHandler(async(req, res) => {
    res.status(200).json({ mensaje: `Tarea ${req.params.id} actualizada` });
});

const eliminarTarea = asyncHandler(async (req, res) => {
  res.status(200).json({ mensaje: `Tarea ${req.params.id} eliminada` });
});


module.exports = { obtenerTareas, actualizarTarea, eliminarTarea, crearTarea};