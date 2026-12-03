const { Router } = require("express");
const { somenteAdmin } = require("../middlewares/autenticacao");
const ReservaController = require("../controllers/ReservaController");

const rotas = Router();

rotas.get("/", ReservaController.listar);
rotas.get("/:id", ReservaController.buscarPorId);
rotas.post("/", ReservaController.criar);
rotas.put("/:id", ReservaController.atualizar);
rotas.delete("/:id", somenteAdmin, ReservaController.remover);

module.exports = rotas;
