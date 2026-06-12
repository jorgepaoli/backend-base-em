const { Router } = require('express');
const leituraRoutes = require('./leituraRoutes');

const router = Router();

router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Resumo das rotas da API',
    routes: [
      'GET /api/health',
      'GET /api/leituras',
      'GET /api/leituras/:id',
      'POST /api/leituras',
      'PUT /api/leituras/:id',
      'DELETE /api/leituras/:id',
      'DELETE /api/leituras'
    ]
  });
});

router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

router.use('/leituras', leituraRoutes);

module.exports = router;