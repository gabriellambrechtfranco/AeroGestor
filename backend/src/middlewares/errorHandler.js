const {
  ForeignKeyConstraintError,
  UniqueConstraintError,
  ValidationError,
} = require("sequelize");
const AppError = require("../errors/AppError");

function errorHandler(erro, requisicao, resposta, proximo) {
  if (erro instanceof AppError) {
    return resposta.status(erro.statusCode).json({ erro: erro.message });
  }

  if (erro instanceof UniqueConstraintError) {
    return resposta.status(409).json({
      erro: "Já existe um registro com esses dados únicos.",
    });
  }

  if (erro instanceof ForeignKeyConstraintError) {
    return resposta.status(409).json({
      erro: "O registro está relacionado a outros dados e não pode ser removido.",
    });
  }

  if (erro instanceof ValidationError) {
    return resposta.status(400).json({
      erro: erro.errors.map((item) => item.message).join(" "),
    });
  }

  console.error(erro);
  return resposta.status(500).json({ erro: "Erro interno do servidor." });
}

module.exports = errorHandler;
