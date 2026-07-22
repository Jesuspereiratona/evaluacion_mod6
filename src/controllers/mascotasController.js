// Controlador didáctico para `mascotas`.
// Este archivo contiene funciones que el estudiante debería completar.

const { getAllMascotas, createMascota, deleteMascotaByName, deleteMascotasByRut } = require('../models/mascotaModel');

const errorResponse = (message, field) => ({
  error: {
    message,
    field
  }
});

// GET /api/mascotas
function listMascotas(req, res) {
  // TODO: manejar parámetros `nombre` y `rut` aquí
  // Actualmente delegamos al router para filtrar, pero idealmente
  // la lógica de filtrado debería estar aquí.
  const { nombre, rut } = req.query;
  const mascotas = getAllMascotas();

  if (nombre) {
    const mascota = mascotas.find((m) => m.nombre.toLowerCase() === nombre.toLowerCase());
    if (!mascota) return res.status(404).json(errorResponse('Mascota no encontrada', 'nombre'));
    return res.json(mascota);
  }

  if (rut) {
    const filtradas = mascotas.filter((m) => String(m.rut).toLowerCase() === String(rut).toLowerCase());
    return res.json(filtradas);
  }

  return res.json(mascotas);
}

// POST /api/mascotas
function addMascota(req, res) {
  const { nombre, rut } = req.body
  if (!nombre?.trim() || !rut?.trim())
    return res.status(400).json(errorResponse('Nombre y rut son obligatorios', 'nombre|rut'))

  if (!/^\d{1,2}\.\d{3}\.\d{3}-[\dkK]$/.test(rut))
    return res.status(400).json(errorResponse('RUT inválido. Ej: 12.345.678-9', 'rut'))

  const duplicado = getAllMascotas().some(m => m.nombre.toLowerCase() === nombre.toLowerCase() && m.rut === rut)
  if (duplicado)
    return res.status(400).json(errorResponse('Mascota ya registrada', 'nombre|rut'))

  return res.status(201).json(createMascota(nombre.trim(), rut.trim()))
}

// DELETE /api/mascotas?nombre=...
// DELETE /api/mascotas?rut=...
function removeMascota(req, res) {
  const { nombre, rut } = req.query;
  if (nombre) {
    const eliminado = deleteMascotaByName(nombre);
    return res.json({ eliminado });
  }
  if (rut) {
    const eliminado = deleteMascotasByRut(rut);
    return res.json({ eliminado });
  }
  return res.status(400).json(errorResponse('Debe indicar nombre o rut', 'nombre|rut'));
}

module.exports = {
  listMascotas,
  addMascota,
  removeMascota
};
