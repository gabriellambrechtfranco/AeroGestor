const AeronaveService = require("../services/AeronaveService");

async function listar(requisicao, resposta, proximo) {
  try {
    const aeronaves = await AeronaveService.listar();
    return resposta.json(aeronaves);
  } catch (erro) {
    return proximo(erro);
  }
}

async function buscarPorId(requisicao, resposta, proximo) {
  try {
    const aeronave = await AeronaveService.buscarPorId(requisicao.params.id);
    return resposta.json(aeronave);
  } catch (erro) {
    return proximo(erro);
  }
}

async function criar(requisicao, resposta, proximo) {
  try {
    const aeronave = await AeronaveService.criar(requisicao.body);
    return resposta.status(201).json(aeronave);
  } catch (erro) {
    return proximo(erro);
  }
}

async function atualizar(requisicao, resposta, proximo) {
  try {
    const aeronave = await AeronaveService.atualizar(
      requisicao.params.id,
      requisicao.body,
    );
    return resposta.json(aeronave);
  } catch (erro) {
    return proximo(erro);
  }
}

async function remover(requisicao, resposta, proximo) {
  try {
    await AeronaveService.remover(requisicao.params.id);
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
