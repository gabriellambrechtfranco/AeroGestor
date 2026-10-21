require("dotenv").config();

const obterDatabaseUrl = require("./database-url");

process.env.DATABASE_URL = obterDatabaseUrl();

const configuracao = {
  use_env_variable: "DATABASE_URL",
  dialect: "postgres",
  dialectOptions: {
    ssl: true,
  },
  logging: false,
};

module.exports = {
  development: configuracao,
  test: configuracao,
  production: configuracao,
};
