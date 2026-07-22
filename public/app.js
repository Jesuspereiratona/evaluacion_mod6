const form = document.getElementById('mascota-form')
const message = document.getElementById('form-message')

form.addEventListener('submit', async (e) => {
  e.preventDefault()
  const nombre = document.getElementById('nombre').value.trim()
  const rut = document.getElementById('rut').value.trim()
  try {
    await axios.post('/api/mascotas', { nombre, rut })
    message.textContent = 'Mascota registrada'
    form.reset()
    cargarTodas()
  } catch (e) {
    message.textContent = 'Error al guardar'
  }
})

async function cargarTodas() {
  const res = await axios.get('/api/mascotas')
  document.getElementById('lista-mascotas').innerHTML = res.data.map(m => `<li>${m.nombre} - ${m.rut}</li>`).join('')
}

async function buscarPorNombre() {
  const res = await axios.get(`/api/mascotas?nombre=${document.getElementById('buscar-nombre').value.trim()}`)
  document.getElementById('resultado-busqueda').innerHTML = `<p>${res.data.nombre} - ${res.data.rut}</p>`
}

async function buscarPorRut() {
  const res = await axios.get(`/api/mascotas?rut=${document.getElementById('buscar-rut').value.trim()}`)
  document.getElementById('resultado-busqueda').innerHTML = res.data.map(m => `<p>${m.nombre} - ${m.rut}</p>`).join('')
}

async function eliminarPorNombre() {
  await axios.delete(`/api/mascotas?nombre=${document.getElementById('eliminar-nombre').value.trim()}`)
  document.getElementById('resultado-eliminacion').textContent = 'Eliminada'
  cargarTodas()
}

async function eliminarPorRut() {
  await axios.delete(`/api/mascotas?rut=${document.getElementById('eliminar-rut').value.trim()}`)
  document.getElementById('resultado-eliminacion').textContent = 'Eliminadas'
  cargarTodas()
}