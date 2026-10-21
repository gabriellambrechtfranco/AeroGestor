const AeroportoService = require("../services/AeroportoService");

async function listar(requisicao, resposta, proximo) {
  try {
    const aeroportos = await AeroportoService.listar();
    return resposta.json(aeroportos);
  } catch (erro) {
    return proximo(erro);
  }
}

async function buscarPorId(requisicao, resposta, proximo) {
  try {
    const aeroporto = await AeroportoService.buscarPorId(requisicao.params.id);
    return resposta.json(aeroporto);
  } catch (erro) {
    return proximo(erro);
  }
}

async function criar(requisicao, resposta, proximo) {
  try {
    const aeroporto = await AeroportoService.criar(requisicao.body);
    return resposta.status(201).json(aeroporto);
  } catch (erro) {
    return proximo(erro);
  }
}

async function atualizar(requisicao, resposta, proximo) {
  try {
    const aeroporto = await AeroportoService.atualizar(
      requisicao.params.id,
      requisicao.body,
    );
    return resposta.json(aeroporto);
  } catch (erro) {
    return proximo(erro);
  }
}

async function remover(requisicao, resposta, proximo) {
  try {
    await AeroportoService.remover(requisicao.params.id);
    return resposta.status(204).send();
  } catch (erro) {
    return proximo(erro);
  }
}

module.exports = {
  atualizar,
  buscarPorId,
  criar,
  listar,
  remover,
};
