require("dotenv").config();

const {
  Aeroporto,
  Aeronave,
  Reserva,
  Usuario,
  Voo,
  sequelize,
} = require("../src/models");
const AutenticacaoService = require("../src/services/AutenticacaoService");

const aeroportosMock = [
  {
    codigo: "POA",
    nome: "Aeroporto Internacional Salgado Filho",
    cidade: "Porto Alegre",
    pais: "Brasil",
  },
  {
    codigo: "GRU",
    nome: "Aeroporto Internacional de Guarulhos",
    cidade: "Guarulhos",
    pais: "Brasil",
  },
  {
    codigo: "GIG",
    nome: "Aeroporto Internacional Tom Jobim",
    cidade: "Rio de Janeiro",
    pais: "Brasil",
  },
  {
    codigo: "CWB",
    nome: "Aeroporto Internacional Afonso Pena",
    cidade: "São José dos Pinhais",
    pais: "Brasil",
  },
  {
    codigo: "FLN",
    nome: "Aeroporto Internacional Hercílio Luz",
    cidade: "Florianópolis",
    pais: "Brasil",
  },
];

const aeronavesMock = [
  {
    prefixo: "PR-AGT",
    fabricante: "Embraer",
    modelo: "E195-E2",
    capacidade: 136,
  },
  {
    prefixo: "PT-WEB",
    fabricante: "Airbus",
    modelo: "A320neo",
    capacidade: 186,
  },
  {
    prefixo: "PR-NOD",
    fabricante: "Boeing",
    modelo: "737-800",
    capacidade: 189,
  },
];

const voosMock = [
  {
    numero: "AG1001",
    origem: "POA",
    destino: "GRU",
    aeronave: "PR-AGT",
    partida: "2026-11-10T12:00:00.000Z",
    chegada: "2026-11-10T13:45:00.000Z",
    preco: 599.9,
    status: "PROGRAMADO",
  },
  {
    numero: "AG1002",
    origem: "GRU",
    destino: "GIG",
    aeronave: "PT-WEB",
    partida: "2026-11-11T14:30:00.000Z",
    chegada: "2026-11-11T15:35:00.000Z",
    preco: 389.5,
    status: "PROGRAMADO",
  },
  {
    numero: "AG2001",
    origem: "CWB",
    destino: "FLN",
    aeronave: "PR-NOD",
    partida: "2026-11-12T10:15:00.000Z",
    chegada: "2026-11-12T11:10:00.000Z",
    preco: 279.9,
    status: "PROGRAMADO",
  },
  {
    numero: "AG3001",
    origem: "FLN",
    destino: "POA",
    aeronave: "PR-AGT",
    partida: "2026-11-13T18:00:00.000Z",
    chegada: "2026-11-13T19:05:00.000Z",
    preco: 319.9,
    status: "PROGRAMADO",
  },
];

const reservasMock = [
  {
    codigo: "RSVMOCK0001",
    voo: "AG1001",
    nome_passageiro: "Ana Souza",
    documento_passageiro: "DOC-MOCK-001",
    assento: "12A",
    status: "CONFIRMADA",
  },
  {
    codigo: "RSVMOCK0002",
    voo: "AG1001",
    nome_passageiro: "Bruno Lima",
    documento_passageiro: "DOC-MOCK-002",
    assento: "12B",
    status: "CONFIRMADA",
  },
  {
    codigo: "RSVMOCK0003",
    voo: "AG1001",
    nome_passageiro: "Carla Martins",
    documento_passageiro: "DOC-MOCK-003",
    assento: "14C",
    status: "CHECK_IN",
  },
  {
    codigo: "RSVMOCK0004",
    voo: "AG1002",
    nome_passageiro: "Diego Alves",
    documento_passageiro: "DOC-MOCK-004",
    assento: "8A",
    status: "CONFIRMADA",
  },
  {
    codigo: "RSVMOCK0005",
    voo: "AG1002",
    nome_passageiro: "Elisa Rocha",
    documento_passageiro: "DOC-MOCK-005",
    assento: "8B",
    status: "CONFIRMADA",
  },
  {
    codigo: "RSVMOCK0006",
    voo: "AG2001",
    nome_passageiro: "Felipe Costa",
    documento_passageiro: "DOC-MOCK-006",
    assento: "5C",
    status: "CHECK_IN",
  },
  {
    codigo: "RSVMOCK0007",
    voo: "AG2001",
    nome_passageiro: "Gabriela Nunes",
    documento_passageiro: "DOC-MOCK-007",
    assento: "6D",
    status: "CONFIRMADA",
  },
  {
    codigo: "RSVMOCK0008",
    voo: "AG3001",
    nome_passageiro: "Henrique Melo",
    documento_passageiro: "DOC-MOCK-008",
    assento: "3A",
    status: "CONFIRMADA",
  },
];

async function buscarOuCriar(Modelo, campoUnico, dados, transaction) {
  const [registro, criado] = await Modelo.findOrCreate({
    where: { [campoUnico]: dados[campoUnico] },
    defaults: dados,
    transaction,
  });

  return { registro, criado };
}

async function criarAdministrador(transaction) {
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_SENHA) {
    console.warn("ADMIN_EMAIL/ADMIN_SENHA não definidos: administrador não criado.");
    return false;
  }

  const email = AutenticacaoService.normalizarEmail(process.env.ADMIN_EMAIL);
  const senha = AutenticacaoService.validarSenha(process.env.ADMIN_SENHA);
  const [, criado] = await Usuario.findOrCreate({
    where: { email },
    defaults: {
      nome: process.env.ADMIN_NOME || "Administrador",
      email,
      senha_hash: await AutenticacaoService.gerarHash(senha),
      tipo: "ADMIN",
    },
    transaction,
  });

  return criado;
}

async function alimentarBanco() {
  await sequelize.authenticate();

  const resumo = await sequelize.transaction(async (transaction) => {
    const criados = {
      aeroportos: 0,
      aeronaves: 0,
      voos: 0,
      reservas: 0,
    };
    const aeroportos = {};
    const aeronaves = {};
    const voos = {};

    for (const dados of aeroportosMock) {
      const resultado = await buscarOuCriar(
        Aeroporto,
        "codigo",
        dados,
        transaction,
      );
      aeroportos[dados.codigo] = resultado.registro;
      if (resultado.criado) criados.aeroportos += 1;
    }

    for (const dados of aeronavesMock) {
      const resultado = await buscarOuCriar(
        Aeronave,
        "prefixo",
        dados,
        transaction,
      );
      aeronaves[dados.prefixo] = resultado.registro;
      if (resultado.criado) criados.aeronaves += 1;
    }

    for (const dados of voosMock) {
      const dadosDoVoo = {
        numero: dados.numero,
        aeroporto_origem_id: aeroportos[dados.origem].id,
        aeroporto_destino_id: aeroportos[dados.destino].id,
        aeronave_id: aeronaves[dados.aeronave].id,
        partida: new Date(dados.partida),
        chegada: new Date(dados.chegada),
        preco: dados.preco,
        status: dados.status,
      };
      const resultado = await buscarOuCriar(
        Voo,
        "numero",
        dadosDoVoo,
        transaction,
      );
      voos[dados.numero] = resultado.registro;
      if (resultado.criado) criados.voos += 1;
    }

    for (const dados of reservasMock) {
      const dadosDaReserva = {
        codigo: dados.codigo,
        voo_id: voos[dados.voo].id,
        nome_passageiro: dados.nome_passageiro,
        documento_passageiro: dados.documento_passageiro,
        assento: dados.assento,
        status: dados.status,
      };
      const resultado = await buscarOuCriar(
        Reserva,
        "codigo",
        dadosDaReserva,
        transaction,
      );
      if (resultado.criado) criados.reservas += 1;
    }

    criados.administrador = await criarAdministrador(transaction);

    return criados;
  });

  console.log("Dados mock processados com sucesso:");
  console.log(`- ${resumo.aeroportos} aeroportos novos`);
  console.log(`- ${resumo.aeronaves} aeronaves novas`);
  console.log(`- ${resumo.voos} voos novos`);
  console.log(`- ${resumo.reservas} reservas novas`);
  console.log(`- administrador ${resumo.administrador ? "criado" : "já existente ou não configurado"}`);
}

alimentarBanco()
  .catch((erro) => {
    console.error(`Falha ao alimentar o banco: ${erro.message}`);
    process.exitCode = 1;
  })
  .finally(() => sequelize.close());
