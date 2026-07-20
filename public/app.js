document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('mascota-form');
  const message = document.getElementById('form-message');
  const list = document.getElementById('lista-mascotas');

  if (!form) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    const rut = document.getElementById('rut').value.trim();

    message.textContent = '';

    try {
      const response = await axios.post('/api/mascotas', { nombre, rut });
      const item = document.createElement('li');
      item.textContent = `${response.data.nombre} - ${response.data.rut}`;
      list.appendChild(item);
      form.reset();
      message.textContent = 'Mascota registrada correctamente';
    } catch (error) {
      message.textContent = error.response?.data?.error || 'No se pudo guardar la mascota';
    }
  });
});
