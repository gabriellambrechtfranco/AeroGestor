const sequelize = require("../config/database");
const Aeroporto = require("./Aeroporto");
const Aeronave = require("./Aeronave");
const Voo = require("./Voo");
const Reserva = require("./Reserva");
const Usuario = require("./Usuario");

const models = {
  Aeroporto: Aeroporto.iniciar(sequelize),
  Aeronave: Aeronave.iniciar(sequelize),
  Voo: Voo.iniciar(sequelize),
  Reserva: Reserva.iniciar(sequelize),
  Usuario: Usuario.iniciar(sequelize),
};

Object.values(models).forEach((model) => {
  if (typeof model.associar === "function") {
    model.associar(models);
  }
});

module.exports = {
  sequelize,
  ...models,
};
