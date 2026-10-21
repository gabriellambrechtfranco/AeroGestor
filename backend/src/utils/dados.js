const AppError = require("../errors/AppError");

function textoObrigatorio(valor, campo) {
  const texto = String(valor ?? "").trim();

  if (!texto) {
    throw new AppError(`O campo ${campo} é obrigatório.`);
  }

  return texto;
}

function inteiroPositivo(valor, campo) {
  const numero = Number(valor);

  if (!Number.isInteger(numero) || numero <= 0) {
    throw new AppError(`O campo ${campo} deve ser um número inteiro positivo.`);
  }

  return numero;
}

function numeroNaoNegativo(valor, campo) {
  const numero = Number(valor);

  if (!Number.isFinite(numero) || numero < 0) {
    throw new AppError(`O campo ${campo} deve ser um número não negativo.`);
  }

  return numero;
}

function dataValida(valor, campo) {
  const data = new Date(valor);

  if (Number.isNaN(data.getTime())) {
    throw new AppError(`O campo ${campo} deve conter uma data válida.`);
  }

  return data;
}

module.exports = {
  dataValida,
  inteiroPositivo,
  numeroNaoNegativo,
  textoObrigatorio,
};
