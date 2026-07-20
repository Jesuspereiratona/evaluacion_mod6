const express = require('express');
const router = express.Router();
const { listMascotas, addMascota, removeMascota } = require('../controllers/mascotasController');

// Routes for the mascotas resource
// - GET /api/mascotas -> list or filter mascotas
// - POST /api/mascotas -> create a mascota
// - DELETE /api/mascotas?nombre=... or ?rut=... -> delete
// The controller functions are in `src/controllers/mascotasController.js`.
router.get('/api/mascotas', listMascotas);
router.post('/api/mascotas', addMascota);
router.delete('/api/mascotas', removeMascota);

module.exports = router;
