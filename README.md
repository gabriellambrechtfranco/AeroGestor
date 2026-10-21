# AeroGestor

Trabalho prático final da disciplina de Programação Web.

O sistema gerencia aeroportos, aeronaves, voos e reservas de passageiros.

## Stack

- Backend: Node.js, Express 4, Sequelize 6 e PostgreSQL no Neon.
- Frontend: React, Vite, React Router e PWA.
- Linguagem: JavaScript com CommonJS no backend.

## Estrutura

```text
trabalho-pratico-aerogestor/
├── backend/   # API, regras de negócio e acesso ao PostgreSQL
└── frontend/  # telas React e recursos do PWA
```

## Executar o backend

No terminal, entre na pasta `backend` e siga estes passos:

1. Copie `.env.example` para um novo arquivo chamado `.env`.
2. Cole a connection string do Neon em `DATABASE_URL`.
3. Instale as dependências com `npm install`.
4. Crie as tabelas com `npm run db:migrate`.
5. Cadastre os dados de demonstração com `npm run db:seed`.
6. Inicie a API com `npm run start:dev`.

A API usa `http://localhost:3006` por padrão.

> O arquivo `.env` é ignorado pelo Git. A connection string do Neon não deve ser
> publicada no GitHub nem enviada junto com o trabalho.

## Executar o frontend

Com o backend ligado, abra outro terminal e entre na pasta `frontend`:

1. Instale as dependências com `npm install`.
2. Inicie a aplicação com `npm run dev`.
3. Abra o endereço informado pelo Vite no navegador.

Durante o desenvolvimento, o frontend utiliza `http://localhost:3006/api`.
Para apontar para outra API, copie `.env.example` para `.env` e altere
`VITE_API_URL`.

O frontend utiliza apenas recursos fundamentais do React:

- `useState` para os formulários e listas;
- `useEffect` para carregar os dados da API;
- `fetch` para as requisições HTTP;
- React Router para navegar entre as telas;
- CSS próprio, sem framework visual;
- manifest e service worker próprios para funcionamento como PWA.

As telas de aeroportos, aeronaves, voos e reservas possuem cadastro,
listagem, edição e remoção.

## Organização do backend

```text
backend/
├── database/migrations/  # criação versionada das tabelas
├── scripts/              # verificação do projeto
└── src/
    ├── config/           # conexão e configuração do Sequelize
    ├── controllers/      # entrada e saída das requisições
    ├── errors/           # erros conhecidos pela aplicação
    ├── middlewares/      # tratamento centralizado de erros
    ├── models/           # entidades do banco de dados
    ├── routes/           # URLs disponíveis na API
    ├── services/         # validações e regras de negócio
    └── utils/            # funções auxiliares
```

Esse formato mantém cada parte com uma responsabilidade clara e facilita a
explicação do Clean Code na apresentação.

## Rotas da API

Todas as entidades oferecem CRUD completo:

| Método | Rota | Ação |
| --- | --- | --- |
| `GET` | `/api/aeroportos` | Lista aeroportos |
| `POST` | `/api/aeroportos` | Cadastra um aeroporto |
| `GET` | `/api/aeroportos/:id` | Busca um aeroporto |
| `PUT` | `/api/aeroportos/:id` | Atualiza um aeroporto |
| `DELETE` | `/api/aeroportos/:id` | Remove um aeroporto |
| `GET/POST` | `/api/aeronaves` | Lista ou cadastra aeronaves |
| `GET/PUT/DELETE` | `/api/aeronaves/:id` | Consulta, atualiza ou remove uma aeronave |
| `GET/POST` | `/api/voos` | Lista ou cadastra voos |
| `GET/PUT/DELETE` | `/api/voos/:id` | Consulta, atualiza ou remove um voo |
| `GET` | `/api/voos/:id/reservas` | Lista os passageiros de um voo |
| `GET/POST` | `/api/reservas` | Lista ou cadastra reservas |
| `GET/PUT/DELETE` | `/api/reservas/:id` | Consulta, atualiza ou remove uma reserva |

### Exemplos de cadastro

Aeroporto:

```json
{
  "codigo": "POA",
  "nome": "Aeroporto Internacional Salgado Filho",
  "cidade": "Porto Alegre",
  "pais": "Brasil"
}
```

Aeronave:

```json
{
  "prefixo": "PR-AGT",
  "fabricante": "Embraer",
  "modelo": "E195-E2",
  "capacidade": 136
}
```

Voo (utilize IDs já cadastrados):

```json
{
  "numero": "AG1001",
  "aeroporto_origem_id": 1,
  "aeroporto_destino_id": 2,
  "aeronave_id": 1,
  "partida": "2026-11-10T12:00:00.000Z",
  "chegada": "2026-11-10T13:45:00.000Z",
  "preco": 599.90,
  "status": "PROGRAMADO"
}
```

Reserva:

```json
{
  "voo_id": 1,
  "nome_passageiro": "Maria da Silva",
  "documento_passageiro": "12345678900",
  "assento": "12A",
  "status": "CONFIRMADA"
}
```

O código da reserva é gerado automaticamente pela API.

## Comandos úteis

- `npm run start:dev`: executa a API com reinício automático.
- `npm start`: executa a API normalmente.
- `npm run db:migrate`: aplica as migrations pendentes.
- `npm run db:migrate:undo`: desfaz a última migration.
- `npm run db:seed`: insere dados mock nas quatro tabelas sem duplicá-los.
- `npm run db:check`: confere as tabelas e chaves estrangeiras no banco.
- `npm run check`: confere a sintaxe dos arquivos JavaScript.
