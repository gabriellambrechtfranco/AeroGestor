const { Aeroporto, Aeronave, Voo } = require("../models");
const AppError = require("../errors/AppError");
const {
  dataValida,
  inteiroPositivo,
  numeroNaoNegativo,
  textoObrigatorio,
} = require("../utils/dados");

const STATUS_VALIDOS = ["PROGRAMADO", "EMBARQUE", "CONCLUIDO", "CANCELADO"];

const relacionamentos = [
  { model: Aeroporto, as: "origem" },
  { model: Aeroporto, as: "destino" },
  { model: Aeronave, as: "aeronave" },
];

function prepararDados(dados) {
  const aeroportoOrigemId = inteiroPositivo(
    dados.aeroporto_origem_id,
    "aeroporto de origem",
  );
  const aeroportoDestinoId = inteiroPositivo(
    dados.aeroporto_destino_id,
    "aeroporto de destino",
  );
  const partida = dataValida(dados.partida, "partida");
  const chegada = dataValida(dados.chegada, "chegada");
  const status = textoObrigatorio(dados.status || "PROGRAMADO", "status").toUpperCase();

  if (aeroportoOrigemId === aeroportoDestinoId) {
    throw new AppError("Os aeroportos de origem e destino devem ser diferentes.");
  }

  if (chegada <= partida) {
    throw new AppError("A chegada deve ocorrer depois da partida.");
  }

  if (!STATUS_VALIDOS.includes(status)) {
    throw new AppError(`Status inválido. Utilize: ${STATUS_VALIDOS.join(", ")}.`);
  }

  return {
    numero: textoObrigatorio(dados.numero, "número").toUpperCase(),
    aeroporto_origem_id: aeroportoOrigemId,
    aeroporto_destino_id: aeroportoDestinoId,
    aeronave_id: inteiroPositivo(dados.aeronave_id, "aeronave"),
    partida,
    chegada,
    preco: numeroNaoNegativo(dados.preco, "preço"),
    status,
  };
}

async function validarRelacionamentos(dados) {
  const [origem, destino, aeronave] = await Promise.all([
    Aeroporto.findByPk(dados.aeroporto_origem_id),
    Aeroporto.findByPk(dados.aeroporto_destino_id),
    Aeronave.findByPk(dados.aeronave_id),
  ]);

  if (!origem) throw new AppError("Aeroporto de origem não encontrado.", 404);
  if (!destino) throw new AppError("Aeroporto de destino não encontrado.", 404);
  if (!aeronave) throw new AppError("Aeronave não encontrada.", 404);
}

async function buscarPorId(id) {
  const voo = await Voo.findByPk(id, { include: relacionamentos });

  if (!voo) {
    throw new AppError("Voo não encontrado.", 404);
  }

  return voo;
}

module.exports = {
  listar() {
    return Voo.findAll({
      include: relacionamentos,
      order: [["partida", "ASC"]],
    });
  },

  buscarPorId,

  async criar(dados) {
    const dadosPreparados = prepararDados(dados);
    await validarRelacionamentos(dadosPreparados);
    return Voo.create(dadosPreparados);
  },

  async atualizar(id, dados) {
    const voo = await buscarPorId(id);
    const dadosPreparados = prepararDados(dados);
    await validarRelacionamentos(dadosPreparados);
    return voo.update(dadosPreparados);
  },

  async remover(id) {
    const voo = await buscarPorId(id);
    await voo.destroy();
  },
};
