const AutenticacaoService = require("../services/AutenticacaoService");

async function cadastrar(requisicao, resposta, proximo) {
  try {
    const sessao = await AutenticacaoService.cadastrar(requisicao.body);
    return resposta.status(201).json(sessao);
  } catch (erro) {
    return proximo(erro);
  }
}

async function entrar(requisicao, resposta, proximo) {
  try {
    const sessao = await AutenticacaoService.entrar(requisicao.body);
    return resposta.json(sessao);
  } catch (erro) {
    return proximo(erro);
  }
}

module.exports = {
  cadastrar,
  entrar,
};
