# backend-base-em

## 1. O que o projeto faz
Este projeto é uma API RESTful para gerenciar leituras ambientais (temperatura e umidade) coletadas por estações de monitoramento. Ele permite a importação de dados via CSV, além de um CRUD completo com filtros e paginação.

## 2. O que é uma API RESTful
Uma API (Application Programming Interface) RESTful é um conjunto de regras arquiteturais que permite a comunicação entre sistemas na web utilizando o protocolo HTTP de forma padronizada e sem estado (stateless), utilizando os métodos GET, POST, PUT, DELETE.

## 3. Arquitetura em N-Camadas
A arquitetura em n-camadas divide o código por responsabilidades, facilitando manutenção, testes e escalabilidade. O projeto está dividido em Rotas, Controllers, Services, Repositories e Models.

## 4. Raio-X da Estrutura de Pastas
- `data/`: Arquivos estáticos (ex: CSV).
- `scripts/`: Scripts automatizados para Windows/Linux.
- `sql/`: Scripts de banco de dados.
- `src/`: Código fonte principal.
  - `config/`: Configuração de banco de dados.
  - `controllers/`: Recebem e respondem requisições HTTP.
  - `dtos/`: Modelagem de entrada/saída de dados.
  - `middlewares/`: Interceptadores (erros e rotas inexistentes).
  - `models/`: Definições ORM das tabelas.
  - `repositories/`: Comunicação direta com o BD.
  - `routes/`: Definição de endpoints.
  - `scripts/`: Scripts Node.js para tarefas específicas.
  - `services/`: Regras de negócio.
  - `utils/`: Funções auxiliares.

## 5. Fluxo de Comunicação
Cliente HTTP → Routes → Controller → Service → DTO → Repository → Model → PostgreSQL

## 6. Requisitos
- Node.js (v18+)
- PostgreSQL (v14+)

## 7. Instalar Node.js
Baixe e instale a versão LTS diretamente do site oficial: https://nodejs.org/

## 8. Preparar o PostgreSQL
Instale o PostgreSQL e garanta que o serviço esteja rodando. O usuário padrão costuma ser `postgres` com a senha que você definir na instalação.

## 9. Criar arquivo .env
Copie o arquivo `.env.example` e renomeie para `.env`. Atualize as credenciais do PostgreSQL caso sua senha seja diferente.

## 10. Instalar dependências
Execute no terminal: `npm install` ou utilize o script de instalação.

## 11. Iniciar a API
`npm start` (Produção) ou `npm run dev` (Desenvolvimento com hot-reload). O banco `db_em` e as tabelas serão criados automaticamente.

## 12. Importar o CSV
`npm run import:csv`

## 13. Limpar e Importar
`npm run import:csv:clear`

## 14. Testar no navegador
Acesse: `http://localhost:3000/`

## 15. Testar usando requests.http
Requer a extensão "REST Client" no VSCode. Basta abrir o arquivo e clicar em "Send Request".

## 16. Testar usando Postman ou Insomnia
Importe as rotas baseadas na documentação abaixo e envie os JSONs no body para POST e PUT.

## 17. Testar com Axios
`npm run test:api`

## 18. Explicação das Rotas
- `GET /`: Informações da API.
- `GET /api`: Resumo das rotas.
- `GET /api/health`: Status ok.
- `GET /api/leituras`: Listagem com paginação (`page`, `limit`) e filtros (`station_id`, `data_inicio`, `data_fim`).
- `GET /api/leituras/:id`: Busca por ID.
- `POST /api/leituras`: Cria nova leitura.
- `PUT /api/leituras/:id`: Atualiza leitura existente.
- `DELETE /api/leituras/:id`: Exclui uma leitura.
- `DELETE /api/leituras`: Exclui todas as leituras (Cuidado!).

## 19. Explicação dos scripts npm
- `start`: Roda o servidor.
- `dev`: Roda o servidor com nodemon.
- `import:csv`: Importa dados do arquivo em.csv.
- `import:csv:clear`: Limpa a tabela e importa o csv.
- `reset:leituras`: Trunca a tabela de leituras.
- `test:api`: Roda testes automatizados locais com Axios.

## 20. Comandos úteis Windows
Acesse a pasta `scripts/windows` e dê um duplo clique no script desejado (ex: `dev.bat`).

## 21. Comandos úteis Linux
Acesse a pasta `scripts/linux`, dê permissão de execução (`chmod +x *.sh`) e execute `./dev.sh`.

## 22. Exemplos de SELECT (PostgreSQL)
`SELECT * FROM public.leituras WHERE temperature_c > 30.0;`

## 23. Conexão com Power BI
No Power BI, escolha "Obter Dados" -> "PostgreSQL". Insira o servidor `localhost` e banco `db_em`.

## 24. Orientações para Gráficos
No Power BI ou similar, agrupe o campo `temperature_c` em "Faixas" (ex: 20-25, 26-30) para gráficos de barras.

## 25. Erros comuns e soluções
- *FATAL: password authentication failed*: Corrija a senha no `.env`.
- *Port 3000 is already in use*: Feche outra aplicação ou mude a porta no `.env`.

## 26. Melhorias futuras
- Implementar autenticação (JWT).
- Adicionar Swagger para documentação interativa.
- Mapear ambientes em Docker.