const path = require('path');
const express = require('express');
const { engine } = require('express-handlebars');
const morgan = require('morgan');
const mascotasRoutes = require('./src/routes/mascotasRoutes');
const { getAllMascotas } = require('./src/models/mascotaModel');

// Crear la app de Express y configurar el puerto
const app = express();
const PORT = process.env.PORT || 3000;

// Configurar el motor de vistas Handlebars
// Nota: `views` se coloca en la raíz del proyecto para que los estudiantes encuentren las plantillas con facilidad.
app.engine('hbs', engine({
  extname: '.hbs',
  defaultLayout: 'main',
  layoutsDir: path.join(__dirname, 'views', 'layouts'),
  partialsDir: path.join(__dirname, 'views', 'partials')
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
// - `express.json()` y `express.urlencoded()` parsean los cuerpos de las peticiones
// - `morgan` registra las solicitudes (útil en desarrollo)
// - `express.static` sirve archivos desde la carpeta `public` (CSS/JS)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use(express.static(path.join(__dirname, 'public')));

// La ruta raíz renderiza la vista Handlebars `home` con los datos actuales.
// Los estudiantes pueden revisar `views/home.hbs` para ver la plantilla y `public/app.js` para el código del cliente.
app.get('/', (req, res) => {
  const mascotas = getAllMascotas();
  res.render('home', { mascotas, error: null });
});

app.use(mascotasRoutes);

// Manejador de errores sencillo: registra y devuelve un error en JSON.
// TODO: los estudiantes pueden mejorarlo para renderizar una página de error en solicitudes HTML.
const errorResponse = (message) => ({
  error: {
    message
  }
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json(errorResponse('Error interno del servidor'));
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

module.exports = app;
