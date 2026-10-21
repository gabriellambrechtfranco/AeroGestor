const crypto = require("crypto");
const { Op } = require("sequelize");
const { Aeroporto, Aeronave, Reserva, Voo } = require("../models");
const AppError = require("../errors/AppError");
const { inteiroPositivo, textoObrigatorio } = require("../utils/dados");

const STATUS_VALIDOS = ["CONFIRMADA", "CHECK_IN", "CANCELADA"];

const vooComRelacionamentos = {
  model: Voo,
  as: "voo",
  include: [
    { model: Aeroporto, as: "origem" },
    { model: Aeroporto, as: "destino" },
    { model: Aeronave, as: "aeronave" },
  ],
};

function gerarCodigo() {
  return `RSV${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
}

function prepararDados(dados, codigoAtual) {
  const status = textoObrigatorio(dados.status || "CONFIRMADA", "status").toUpperCase();

  if (!STATUS_VALIDOS.includes(status)) {
    throw new AppError(`Status inválido. Utilize: ${STATUS_VALIDOS.join(", ")}.`);
  }

  return {
    codigo: codigoAtual || gerarCodigo(),
    voo_id: inteiroPositivo(dados.voo_id, "voo"),
    nome_passageiro: textoObrigatorio(dados.nome_passageiro, "nome do passageiro"),
    documento_passageiro: textoObrigatorio(
      dados.documento_passageiro,
      "documento do passageiro",
    ).toUpperCase(),
    assento: textoObrigatorio(dados.assento, "assento").toUpperCase(),
    status,
  };
}

async function buscarVoo(id) {
  const voo = await Voo.findByPk(id, { include: [{ model: Aeronave, as: "aeronave" }] });

  if (!voo) {
    throw new AppError("Voo não encontrado.", 404);
  }

  if (voo.status === "CANCELADO") {
    throw new AppError("Não é possível reservar um voo cancelado.");
  }

  return voo;
}

async function validarDisponibilidade(dados, reservaId = null) {
  const voo = await buscarVoo(dados.voo_id);
  const filtroOutrasReservas = reservaId ? { id: { [Op.ne]: reservaId } } : {};

  const [assentoOcupado, passageiroExistente, quantidadeConfirmada] = await Promise.all([
    Reserva.findOne({
      where: {
        voo_id: dados.voo_id,
        assento: dados.assento,
        ...filtroOutrasReservas,
      },
    }),
    Reserva.findOne({
      where: {
        voo_id: dados.voo_id,
        documento_passageiro: dados.documento_passageiro,
        ...filtroOutrasReservas,
      },
    }),
    Reserva.count({
      where: {
        voo_id: dados.voo_id,
        status: { [Op.ne]: "CANCELADA" },
        ...filtroOutrasReservas,
      },
    }),
  ]);

  if (assentoOcupado) {
    throw new AppError("O assento informado já está ocupado.", 409);
  }

  if (passageiroExistente) {
    throw new AppError("O passageiro já possui uma reserva nesse voo.", 409);
  }

  if (dados.status !== "CANCELADA" && quantidadeConfirmada >= voo.aeronave.capacidade) {
    throw new AppError("O voo atingiu a capacidade máxima da aeronave.", 409);
  }
}

async function buscarPorId(id) {
  const reserva = await Reserva.findByPk(id, { include: [vooComRelacionamentos] });

  if (!reserva) {
    throw new AppError("Reserva não encontrada.", 404);
  }

  return reserva;
}

module.exports = {
  listar() {
    return Reserva.findAll({
      include: [vooComRelacionamentos],
      order: [["created_at", "DESC"]],
    });
  },

  buscarPorId,

  async listarPorVoo(vooId) {
    await buscarVoo(vooId);
    return Reserva.findAll({
      where: { voo_id: vooId },
      order: [["assento", "ASC"]],
    });
  },

  async criar(dados) {
    const dadosPreparados = prepararDados(dados);
    await validarDisponibilidade(dadosPreparados);
    return Reserva.create(dadosPreparados);
  },

  async atualizar(id, dados) {
    const reserva = await buscarPorId(id);
    const dadosPreparados = prepararDados(dados, reserva.codigo);
    await validarDisponibilidade(dadosPreparados, reserva.id);
    return reserva.update(dadosPreparados);
  },

  async remover(id) {
    const reserva = await buscarPorId(id);
    await reserva.destroy();
  },
};
