const { Router } = require("express");
const ReservaController = require("../controllers/ReservaController");

const rotas = Router();

rotas.get("/", ReservaController.listar);
rotas.get("/:id", ReservaController.buscarPorId);
rotas.post("/", ReservaController.criar);
rotas.put("/:id", ReservaController.atualizar);
rotas.delete("/:id", ReservaController.remover);

module.exports = rotas;
