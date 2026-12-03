const AppError = require("../errors/AppError");
const AutenticacaoService = require("../services/AutenticacaoService");

async function autenticar(requisicao, resposta, proximo) {
  try {
    const [esquema, token] = String(requisicao.headers.authorization ?? "").split(" ");

    if (esquema !== "Bearer" || !token) {
      throw new AppError("Autenticação necessária. Entre para continuar.", 401);
    }

    const conteudo = AutenticacaoService.verificarToken(token);

    // O usuário é buscado no banco a cada requisição para refletir
    // remoções e mudanças de tipo feitas depois da emissão do token.
    const usuario = await AutenticacaoService.buscarUsuario(conteudo.sub).catch(() => {
      throw new AppError("Sessão inválida ou expirada. Entre novamente.", 401);
    });

    requisicao.usuario = usuario;
    return proximo();
  } catch (erro) {
    return proximo(erro);
  }
}

function somenteAdmin(requisicao, resposta, proximo) {
  if (requisicao.usuario?.tipo !== "ADMIN") {
    return proximo(
      new AppError("Somente administradores podem remover registros.", 403),
    );
  }

  return proximo();
}

module.exports = {
  autenticar,
  somenteAdmin,
};
