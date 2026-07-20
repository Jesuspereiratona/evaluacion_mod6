const express = require('express');
const router = express.Router();
const { listMascotas, addMascota, removeMascota } = require('../controllers/mascotasController');

// Rutas para el recurso mascotas
// - GET /api/mascotas -> listar o filtrar mascotas
// - POST /api/mascotas -> crear una mascota
// - DELETE /api/mascotas?nombre=... o ?rut=... -> eliminar
// Las funciones del controlador están en `src/controllers/mascotasController.js`.
router.get('/api/mascotas', listMascotas);
router.post('/api/mascotas', addMascota);
router.delete('/api/mascotas', removeMascota);

module.exports = router;
