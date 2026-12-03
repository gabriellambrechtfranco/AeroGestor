const AutenticacaoService = require("../services/AutenticacaoService");

// As rotas usam sempre o id do token, nunca um id vindo da URL ou do corpo.
// Assim, cada usuário só consegue ver e alterar os próprios dados.
function meusDados(requisicao, resposta) {
  return resposta.json(requisicao.usuario);
}

async function atualizarMeusDados(requisicao, resposta, proximo) {
  try {
    const usuario = await AutenticacaoService.atualizarProprioUsuario(
      requisicao.usuario.id,
      requisicao.body,
    );
    return resposta.json(usuario);
  } catch (erro) {
    return proximo(erro);
  }
}

module.exports = {
  atualizarMeusDados,
  meusDados,
};
