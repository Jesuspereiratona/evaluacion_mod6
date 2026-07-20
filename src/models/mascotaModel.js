const path = require('path');
const { readFileJSON, writeFileJSON } = require('../helpers/fileHelper');

const DATA_FILE = path.join(__dirname, '..', '..', 'data', 'mascotas.json');

function getAllMascotas() {
  return readFileJSON(DATA_FILE);
}

function createMascota(nombre, rut) {
  const mascotas = getAllMascotas();
  const nuevaMascota = { nombre, rut };
  mascotas.push(nuevaMascota);
  writeFileJSON(DATA_FILE, mascotas);
  return nuevaMascota;
}

function deleteMascotaByName(nombre) {
  const mascotas = getAllMascotas();
  const nuevaLista = mascotas.filter((item) => item.nombre !== nombre);
  writeFileJSON(DATA_FILE, nuevaLista);
  return nuevaLista.length < mascotas.length;
}

function deleteMascotasByRut(rut) {
  const mascotas = getAllMascotas();
  const nuevaLista = mascotas.filter((item) => item.rut !== rut);
  writeFileJSON(DATA_FILE, nuevaLista);
  return nuevaLista.length < mascotas.length;
}

module.exports = {
  getAllMascotas,
  createMascota,
  deleteMascotaByName,
  deleteMascotasByRut
};

// TODO: agregar validaciones de nombre y RUT aquí.
// TODO: más adelante sustituir este modelo JSON por Sequelize.
