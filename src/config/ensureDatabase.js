const { Client } = require('pg');
require('dotenv').config();

async function ensureDatabaseExists() {
  const client = new Client({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_MAINTENANCE_NAME || 'postgres',
  });

  try {
    await client.connect();
    const dbName = process.env.DB_NAME;
    
    const res = await client.query(`SELECT 1 FROM pg_database WHERE datname='${dbName}'`);
    if (res.rowCount === 0) {
      console.log(`Banco de dados "${dbName}" não existe. Criando...`);
      await client.query(`CREATE DATABASE "${dbName}"`);
      console.log(`Banco de dados "${dbName}" criado com sucesso.`);
    } else {
      console.log(`Banco de dados "${dbName}" já existe.`);
    }
  } catch (error) {
    console.error('Erro ao verificar/criar banco de dados:', error);
    throw error;
  } finally {
    await client.end();
  }
}

module.exports = ensureDatabaseExists;