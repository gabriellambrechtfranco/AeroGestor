const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { Usuario } = require("../models");
const AppError = require("../errors/AppError");
const obterConfiguracaoJwt = require("../config/jwt");
const { textoObrigatorio } = require("../utils/dados");

const RODADAS_DO_HASH = 10;
const TAMANHO_MINIMO_DA_SENHA = 6;

function normalizarEmail(valor) {
  return textoObrigatorio(valor, "e-mail").toLowerCase();
}

function validarSenha(valor, campo = "senha") {
  const senha = String(valor ?? "");

  if (senha.length < TAMANHO_MINIMO_DA_SENHA) {
    throw new AppError(
      `O campo ${campo} deve possuir pelo menos ${TAMANHO_MINIMO_DA_SENHA} caracteres.`,
    );
  }

  return senha;
}

function gerarHash(senha) {
  return bcrypt.hash(senha, RODADAS_DO_HASH);
}

function gerarToken(usuario) {
  const { segredo, expiraEm } = obterConfiguracaoJwt();

  return jwt.sign({ tipo: usuario.tipo }, segredo, {
    subject: String(usuario.id),
    expiresIn: expiraEm,
  });
}

function respostaDeSessao(usuario) {
  return { token: gerarToken(usuario), usuario };
}

async function buscarUsuario(id) {
  const usuario = await Usuario.findByPk(id);

  if (!usuario) {
    throw new AppError("Usuário não encontrado.", 404);
  }

  return usuario;
}

module.exports = {
  async cadastrar(dados) {
    // O cadastro público sempre cria usuários comuns. O tipo enviado é ignorado.
    const usuario = await Usuario.create({
      nome: textoObrigatorio(dados.nome, "nome"),
      email: normalizarEmail(dados.email),
      senha_hash: await gerarHash(validarSenha(dados.senha)),
      tipo: "COMUM",
    });

    return respostaDeSessao(usuario);
  },

  async entrar(dados) {
    const email = normalizarEmail(dados.email);
    const senha = String(dados.senha ?? "");
    const usuario = await Usuario.findOne({ where: { email } });
    const senhaConfere = usuario && (await bcrypt.compare(senha, usuario.senha_hash));

    if (!senhaConfere) {
      throw new AppError("E-mail ou senha inválidos.", 401);
    }

    return respostaDeSessao(usuario);
  },

  verificarToken(token) {
    const { segredo } = obterConfiguracaoJwt();

    try {
      return jwt.verify(token, segredo);
    } catch (erro) {
      throw new AppError("Sessão inválida ou expirada. Entre novamente.", 401);
    }
  },

  buscarUsuario,

  async atualizarProprioUsuario(id, dados) {
    const usuario = await buscarUsuario(id);
    const alteracoes = {
      nome: textoObrigatorio(dados.nome, "nome"),
      email: normalizarEmail(dados.email),
    };

    const trocouEmail = alteracoes.email !== usuario.email;
    const trocouSenha = Boolean(dados.novaSenha);

    // Alterar o e-mail ou a senha exige a confirmação da senha atual.
    if (trocouEmail || trocouSenha) {
      const senhaAtual = String(dados.senhaAtual ?? "");
      const confere = await bcrypt.compare(senhaAtual, usuario.senha_hash);

      if (!confere) {
        throw new AppError("A senha atual informada está incorreta.", 400);
      }
    }

    if (trocouSenha) {
      alteracoes.senha_hash = await gerarHash(validarSenha(dados.novaSenha, "nova senha"));
    }

    // O próprio usuário não pode alterar o seu tipo.
    await usuario.update(alteracoes);
    return usuario;
  },

  gerarHash,
  normalizarEmail,
  validarSenha,
};
