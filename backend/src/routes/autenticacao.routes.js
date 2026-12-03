const { Router } = require("express");
const AutenticacaoController = require("../controllers/AutenticacaoController");

const rotas = Router();

rotas.post("/cadastro", AutenticacaoController.cadastrar);
rotas.post("/login", AutenticacaoController.entrar);

module.exports = rotas;
