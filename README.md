# AeroGestor

Trabalho prático final da disciplina de Programação Web.

O sistema gerencia aeroportos, aeronaves, voos e reservas de passageiros.

## Segurança (trabalho prático 2)

| Requisito | Como foi atendido |
| --- | --- |
| 1. API protegida com JWT | `POST /api/auth/login` devolve um token JWT. Todas as rotas de aeroportos, aeronaves, voos, reservas e usuários passam pelo middleware `autenticar` e respondem `401` sem um token `Bearer` válido. |
| 2. CRUD do frontend só para autenticados | As telas ficam dentro do componente `RotaProtegida`, que envia para `/login` quem não tem sessão. |
| 3. Criação do próprio login | Tela `/cadastro` e rota `POST /api/auth/cadastro`. As senhas são gravadas com hash bcrypt. |
| 4. Ver e editar os próprios dados | Tela `/meus-dados` e rotas `GET/PUT /api/usuarios/me`. O id vem sempre do token, então ninguém acessa os dados de outro usuário. Alterar e-mail ou senha exige a senha atual. |
| 5. Só administradores removem | Os usuários têm `tipo` `ADMIN` ou `COMUM`. Rotas `DELETE` passam pelo middleware `somenteAdmin` (`403` para comuns) e o botão "Remover" só aparece para administradores. |

O cadastro público sempre cria usuários `COMUM`. O administrador é criado
pelo `npm run db:seed` com os dados de `ADMIN_NOME`, `ADMIN_EMAIL` e
`ADMIN_SENHA` do `.env`.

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
3. Defina um `JWT_SECRET` aleatório (mínimo 32 caracteres) e os dados do
   administrador em `ADMIN_EMAIL` e `ADMIN_SENHA`.
4. Instale as dependências com `npm install`.
5. Crie as tabelas com `npm run db:migrate`.
6. Cadastre os dados de demonstração e o administrador com `npm run db:seed`.
7. Inicie a API com `npm run start:dev`.

A API usa `http://localhost:3006` por padrão.

> O arquivo `.env` é ignorado pelo Git. A connection string do Neon, o
> `JWT_SECRET` e a senha do administrador não devem ser publicados no GitHub
> nem enviados junto com o trabalho. No serviço de hospedagem, cadastre essas
> variáveis nas configurações de ambiente.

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
- Context API para compartilhar o usuário autenticado entre as telas;
- `fetch` para as requisições HTTP;
- React Router para navegar entre as telas;
- CSS próprio, sem framework visual;
- manifest e service worker próprios para funcionamento como PWA.

As telas de aeroportos, aeronaves, voos e reservas possuem cadastro,
listagem, edição e remoção (a remoção só aparece para administradores).

O token JWT fica no `localStorage` e é enviado no cabeçalho
`Authorization` de cada requisição. Se a API responder `401`, a sessão é
encerrada e o usuário volta para a tela de login.

## Organização do backend

```text
backend/
├── database/migrations/  # criação versionada das tabelas
├── scripts/              # verificação do projeto
└── src/
    ├── config/           # conexão e configuração do Sequelize
    ├── controllers/      # entrada e saída das requisições
    ├── errors/           # erros conhecidos pela aplicação
    ├── middlewares/      # autenticação, autorização e tratamento de erros
    ├── models/           # entidades do banco de dados
    ├── routes/           # URLs disponíveis na API
    ├── services/         # validações e regras de negócio
    └── utils/            # funções auxiliares
```

Esse formato mantém cada parte com uma responsabilidade clara e facilita a
explicação do Clean Code na apresentação.

## Rotas da API

Rotas públicas:

| Método | Rota | Ação |
| --- | --- | --- |
| `POST` | `/api/auth/cadastro` | Cria um usuário comum e devolve o token |
| `POST` | `/api/auth/login` | Autentica e devolve o token |

As demais rotas exigem o cabeçalho `Authorization: Bearer <token>`:

| Método | Rota | Ação |
| --- | --- | --- |
| `GET` | `/api/usuarios/me` | Mostra os dados do usuário autenticado |
| `PUT` | `/api/usuarios/me` | Altera nome, e-mail ou senha do usuário autenticado |

Todas as entidades oferecem CRUD completo. As rotas `DELETE` só podem ser
usadas por administradores:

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

Usuário (`POST /api/auth/cadastro`):

```json
{
  "nome": "Maria da Silva",
  "email": "maria@exemplo.com",
  "senha": "minhasenha"
}
```

Alteração dos próprios dados (`PUT /api/usuarios/me`). `senhaAtual` só é
obrigatória para trocar o e-mail ou a senha:

```json
{
  "nome": "Maria da Silva",
  "email": "maria@exemplo.com",
  "senhaAtual": "minhasenha",
  "novaSenha": "novasenha"
}
```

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
- `npm run db:seed`: insere dados mock e o administrador sem duplicá-los.
- `npm run db:check`: confere as tabelas e chaves estrangeiras no banco.
- `npm run check`: confere a sintaxe dos arquivos JavaScript.
