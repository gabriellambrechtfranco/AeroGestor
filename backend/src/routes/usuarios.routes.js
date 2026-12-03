const { Router } = require("express");
const UsuarioController = require("../controllers/UsuarioController");

const rotas = Router();

rotas.get("/me", UsuarioController.meusDados);
rotas.put("/me", UsuarioController.atualizarMeusDados);

module.exports = rotas;
