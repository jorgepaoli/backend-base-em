const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
require('dotenv').config();

const ensureDatabaseExists = require('../config/ensureDatabase');
const sequelize = require('../config/database');
require('../models/Leitura');
const LeituraService = require('../services/LeituraService');

const args = process.argv.slice(2);
const clearBeforeImport = args.includes('--clear');

async function importCsv() {
  try {
    console.log('Verificando banco de dados...');
    await ensureDatabaseExists();
    
    console.log('Conectando ao banco...');
    await sequelize.authenticate();
    await sequelize.sync();

    if (clearBeforeImport) {
      console.log('Limpando tabela de leituras...');
      await LeituraService.deleteAll();
      console.log('Tabela limpa.');
    }

    const csvPath = path.resolve(__dirname, '../../data/em.csv');
    const results = [];

    console.log(`Lendo arquivo: ${csvPath}...`);
    
    await new Promise((resolve, reject) => {
      fs.createReadStream(csvPath)
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', resolve)
        .on('error', reject);
    });

    console.log(`Iniciando importação em lote de ${results.length} registros...`);
    const count = await LeituraService.bulkCreate(results);
    
    console.log(`Importação concluída! Total de registros inseridos: ${count}`);

  } catch (error) {
    console.error('Erro na importação:', error);
  } finally {
    await sequelize.close();
    console.log('Conexão encerrada.');
    process.exit(0);
  }
}

importCsv();