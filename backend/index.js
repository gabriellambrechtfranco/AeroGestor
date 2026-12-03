require("dotenv").config();

const app = require("./src/app");
const obterConfiguracaoJwt = require("./src/config/jwt");
const { sequelize } = require("./src/models");

const porta = Number(process.env.PORT) || 3006;

async function iniciarServidor() {
  try {
    obterConfiguracaoJwt();
    await sequelize.authenticate();
    console.log("Conexão com o PostgreSQL estabelecida.");

    app.listen(porta, () => {
      console.log(`AeroGestor API executando em http://localhost:${porta}/api`);
    });
  } catch (erro) {
    console.error("Não foi possível iniciar a API:", erro.message);
    process.exitCode = 1;
  }
}

iniciarServidor();
