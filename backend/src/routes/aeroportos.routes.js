const { Router } = require("express");
const AeroportoController = require("../controllers/AeroportoController");

const rotas = Router();

rotas.get("/", AeroportoController.listar);
rotas.get("/:id", AeroportoController.buscarPorId);
rotas.post("/", AeroportoController.criar);
rotas.put("/:id", AeroportoController.atualizar);
rotas.delete("/:id", AeroportoController.remover);

module.exports = rotas;
