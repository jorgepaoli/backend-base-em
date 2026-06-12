const express = require('express');
const cors = require('cors');
const routes = require('./routes/index');
const errorHandler = require('./middlewares/errorHandler');
const notFoundHandler = require('./middlewares/notFoundHandler');

const app = express();

app.use(cors());
app.use(express.json());

// Rota raiz funcional
app.get('/', (req, res) => {
  res.json({
    message: 'API RESTful em N-Camadas em execução!',
    project: 'backend-base-em',
    database: process.env.DB_NAME || 'db_em',
    mainRoutes: '/api/leituras'
  });
});

// Rotas da API
app.use('/api', routes);

// Middlewares
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;