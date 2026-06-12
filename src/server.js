require('dotenv').config();
const app = require('./app');
const sequelize = require('./config/database');
const ensureDatabaseExists = require('./config/ensureDatabase');
require('./models/Leitura'); // Carrega o model para sincronizar

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    // 1. Verifica/Cria Banco de Dados Automático
    await ensureDatabaseExists();

    // 2. Conecta e sincroniza Models (cria tabelas se não existirem)
    await sequelize.authenticate();
    console.log('Conexão com o PostgreSQL estabelecida com sucesso.');
    
    await sequelize.sync();
    console.log('Modelos sincronizados com o banco de dados.');

    // 3. Inicia a API
    app.listen(PORT, () => {
      console.log(`Servidor rodando em: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Falha ao iniciar o servidor:', error);
    process.exit(1);
  }
}

startServer();