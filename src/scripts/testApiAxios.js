const axios = require('axios');

const API_URL = 'http://localhost:3000/api';

async function testApi() {
  try {
    console.log('--- Iniciando Testes com Axios ---');

    // 1. Chamar GET /api/health
    const health = await axios.get(`${API_URL}/health`);
    console.log('\n[GET] /api/health -> Status:', health.status, health.data);

    // 2. Fazer um POST criando uma leitura de teste
    const novaLeitura = {
      station_id: 'EM-SCRIPT-AXIOS-01',
      timestamp: new Date().toISOString(),
      temperature_c: 25.5,
      humidity_pct: 60.2
    };
    const postRes = await axios.post(`${API_URL}/leituras`, novaLeitura);
    console.log('\n[POST] /api/leituras -> Criado com ID:', postRes.data.data.id);
    const idCriado = postRes.data.data.id;

    // 3. Buscar a leitura criada por ID
    const getByIdRes = await axios.get(`${API_URL}/leituras/${idCriado}`);
    console.log(`\n[GET] /api/leituras/${idCriado} -> Station:`, getByIdRes.data.data.station_id);

    // 4. Chamar GET /api/leituras?page=1&limit=5
    const listRes = await axios.get(`${API_URL}/leituras?page=1&limit=5`);
    console.log('\n[GET] /api/leituras -> Total Registros:', listRes.data.meta.total);

    console.log('\n--- Testes Finalizados com Sucesso ---');
  } catch (error) {
    console.error('\nErro nos testes:', error.response ? error.response.data : error.message);
  }
}

testApi();