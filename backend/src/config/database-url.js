function obterDatabaseUrl() {
  const valor = process.env.DATABASE_URL;

  if (!valor) {
    throw new Error("A variável DATABASE_URL não foi definida no arquivo .env.");
  }

  const url = new URL(valor);

  if (url.protocol !== "postgres:" && url.protocol !== "postgresql:") {
    throw new Error("DATABASE_URL deve ser uma URL de conexão PostgreSQL válida.");
  }

  url.searchParams.set("sslmode", "verify-full");
  return url.toString();
}

module.exports = obterDatabaseUrl;
