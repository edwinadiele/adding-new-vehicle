const express = require('express');
const session = require('express-session');
const inventoryRoutes = require('./routes/inventory-routes');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));
app.use(session({ secret: 'secret-key', resave: false, saveUninitialized: true }));

app.set('view engine', 'ejs');

app.use('/inventory', inventoryRoutes);

// 404
app.use((req, res) => res.status(404).render('errors/404'));

// 500
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('errors/500');
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));