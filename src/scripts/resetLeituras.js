require('dotenv').config();
const ensureDatabaseExists = require('../config/ensureDatabase');
const sequelize = require('../config/database');
require('../models/Leitura');
const LeituraService = require('../services/LeituraService');

async function reset() {
  try {
    await ensureDatabaseExists();
    await sequelize.authenticate();
    await sequelize.sync();

    console.log('Iniciando limpeza da tabela leituras...');
    await LeituraService.deleteAll();
    console.log('Tabela "leituras" limpa e ID reiniciado com sucesso!');

  } catch (error) {
    console.error('Erro ao limpar a tabela:', error);
  } finally {
    await sequelize.close();
    process.exit(0);
  }
}

reset();