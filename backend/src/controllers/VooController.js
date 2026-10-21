const VooService = require("../services/VooService");

async function listar(requisicao, resposta, proximo) {
  try {
    const voos = await VooService.listar();
    return resposta.json(voos);
  } catch (erro) {
    return proximo(erro);
  }
}

async function buscarPorId(requisicao, resposta, proximo) {
  try {
    const voo = await VooService.buscarPorId(requisicao.params.id);
    return resposta.json(voo);
  } catch (erro) {
    return proximo(erro);
  }
}

async function criar(requisicao, resposta, proximo) {
  try {
    const voo = await VooService.criar(requisicao.body);
    return resposta.status(201).json(voo);
  } catch (erro) {
    return proximo(erro);
  }
}

async function atualizar(requisicao, resposta, proximo) {
  try {
    const voo = await VooService.atualizar(
      requisicao.params.id,
      requisicao.body,
    );
    return resposta.json(voo);
  } catch (erro) {
    return proximo(erro);
  }
}

async function remover(requisicao, resposta, proximo) {
  try {
    await VooService.remover(requisicao.params.id);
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
