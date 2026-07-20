// Controlador didáctico para `mascotas`.
// Este archivo contiene funciones que el estudiante debería completar.

const { getAllMascotas, createMascota, deleteMascotaByName, deleteMascotasByRut } = require('../models/mascotaModel');

// GET /api/mascotas
function listMascotas(req, res) {
  // TODO: manejar parámetros `nombre` y `rut` aquí
  // Actualmente delegamos al router para filtrar, pero idealmente
  // la lógica de filtrado debería estar aquí.
  const { nombre, rut } = req.query;
  const mascotas = getAllMascotas();

  if (nombre) {
    const mascota = mascotas.find((m) => m.nombre.toLowerCase() === nombre.toLowerCase());
    if (!mascota) return res.status(404).json({ error: 'Mascota no encontrada' });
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
  const { nombre, rut } = req.body;
  if (!nombre || !rut) return res.status(400).json({ error: 'Nombre y rut son obligatorios' });

  // TODO: Validaciones más robustas (formato RUT, duplicados, etc.)
  const nueva = createMascota(nombre, rut);
  return res.status(201).json(nueva);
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
  return res.status(400).json({ error: 'Debe indicar nombre o rut' });
}

module.exports = {
  listMascotas,
  addMascota,
  removeMascota
};
