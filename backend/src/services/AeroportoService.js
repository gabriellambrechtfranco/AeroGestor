const { Aeroporto } = require("../models");
const AppError = require("../errors/AppError");
const { textoObrigatorio } = require("../utils/dados");

function prepararDados(dados) {
  const codigo = textoObrigatorio(dados.codigo, "código").toUpperCase();

  if (codigo.length !== 3) {
    throw new AppError("O código do aeroporto deve possuir 3 caracteres.");
  }

  return {
    codigo,
    nome: textoObrigatorio(dados.nome, "nome"),
    cidade: textoObrigatorio(dados.cidade, "cidade"),
    pais: textoObrigatorio(dados.pais, "país"),
  };
}

async function buscarPorId(id) {
  const aeroporto = await Aeroporto.findByPk(id);

  if (!aeroporto) {
    throw new AppError("Aeroporto não encontrado.", 404);
  }

  return aeroporto;
}

module.exports = {
  listar() {
    return Aeroporto.findAll({ order: [["codigo", "ASC"]] });
  },

  buscarPorId,

  criar(dados) {
    return Aeroporto.create(prepararDados(dados));
  },

  async atualizar(id, dados) {
    const aeroporto = await buscarPorId(id);
    return aeroporto.update(prepararDados(dados));
  },

  async remover(id) {
    const aeroporto = await buscarPorId(id);
    await aeroporto.destroy();
  },
};
