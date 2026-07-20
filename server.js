const path = require('path');
const express = require('express');
const { engine } = require('express-handlebars');
const morgan = require('morgan');
const mascotasRoutes = require('./src/routes/mascotasRoutes');
const { getAllMascotas } = require('./src/models/mascotaModel');

// Create Express app and configure port
const app = express();
const PORT = process.env.PORT || 3000;

// Configure Handlebars view engine
// Note: `views` is placed at the project root to make templates easy to find for students.
app.engine('hbs', engine({
  extname: '.hbs',
  defaultLayout: 'main',
  layoutsDir: path.join(__dirname, 'views', 'layouts'),
  partialsDir: path.join(__dirname, 'views', 'partials')
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
// - `express.json()` and `express.urlencoded()` parse request bodies
// - `morgan` logs requests (useful in development)
// - `express.static` serves files from the `public` folder (CSS/JS)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use(express.static(path.join(__dirname, 'public')));

// Root route renders the Handlebars `home` view with current data.
// Students can inspect `views/home.hbs` to see the template and `public/app.js` for client-side code.
app.get('/', (req, res) => {
  const mascotas = getAllMascotas();
  res.render('home', { mascotas, error: null });
});

app.use(mascotasRoutes);

// Simple error handler: logs and returns a JSON error.
// TODO: students can improve this to render an error page for HTML requests.
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Error interno del servidor' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

module.exports = app;
