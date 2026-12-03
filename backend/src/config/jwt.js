function obterConfiguracaoJwt() {
  const segredo = process.env.JWT_SECRET;

  if (!segredo || segredo.length < 32) {
    throw new Error(
      "A variável JWT_SECRET deve ser definida no arquivo .env com pelo menos 32 caracteres.",
    );
  }

  return {
    segredo,
    expiraEm: process.env.JWT_EXPIRES_IN || "8h",
  };
}

module.exports = obterConfiguracaoJwt;
