const { Aeronave } = require("../models");
const AppError = require("../errors/AppError");
const { inteiroPositivo, textoObrigatorio } = require("../utils/dados");

function prepararDados(dados) {
  return {
    prefixo: textoObrigatorio(dados.prefixo, "prefixo").toUpperCase(),
    fabricante: textoObrigatorio(dados.fabricante, "fabricante"),
    modelo: textoObrigatorio(dados.modelo, "modelo"),
    capacidade: inteiroPositivo(dados.capacidade, "capacidade"),
  };
}

async function buscarPorId(id) {
  const aeronave = await Aeronave.findByPk(id);

  if (!aeronave) {
    throw new AppError("Aeronave não encontrada.", 404);
  }

  return aeronave;
}

module.exports = {
  listar() {
    return Aeronave.findAll({ order: [["prefixo", "ASC"]] });
  },

  buscarPorId,

  criar(dados) {
    return Aeronave.create(prepararDados(dados));
  },

  async atualizar(id, dados) {
    const aeronave = await buscarPorId(id);
    return aeronave.update(prepararDados(dados));
  },

  async remover(id) {
    const aeronave = await buscarPorId(id);
    await aeronave.destroy();
  },
};
