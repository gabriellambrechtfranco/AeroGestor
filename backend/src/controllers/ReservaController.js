const ReservaService = require("../services/ReservaService");

async function listar(requisicao, resposta, proximo) {
  try {
    const reservas = await ReservaService.listar();
    return resposta.json(reservas);
  } catch (erro) {
    return proximo(erro);
  }
}

async function buscarPorId(requisicao, resposta, proximo) {
  try {
    const reserva = await ReservaService.buscarPorId(requisicao.params.id);
    return resposta.json(reserva);
  } catch (erro) {
    return proximo(erro);
  }
}

async function criar(requisicao, resposta, proximo) {
  try {
    const reserva = await ReservaService.criar(requisicao.body);
    return resposta.status(201).json(reserva);
  } catch (erro) {
    return proximo(erro);
  }
}

async function atualizar(requisicao, resposta, proximo) {
  try {
    const reserva = await ReservaService.atualizar(
      requisicao.params.id,
      requisicao.body,
    );
    return resposta.json(reserva);
  } catch (erro) {
    return proximo(erro);
  }
}

async function remover(requisicao, resposta, proximo) {
  try {
    await ReservaService.remover(requisicao.params.id);
    return resposta.status(204).send();
  } catch (erro) {
    return proximo(erro);
  }
}

async function listarPorVoo(requisicao, resposta, proximo) {
  try {
    const reservas = await ReservaService.listarPorVoo(requisicao.params.id);
    return resposta.json(reservas);
  } catch (erro) {
    return proximo(erro);
  }
}

module.exports = {
  atualizar,
  buscarPorId,
  criar,
  listar,
  listarPorVoo,
  remover,
};
