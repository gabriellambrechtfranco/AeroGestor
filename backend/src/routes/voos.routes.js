const { Router } = require("express");
const { somenteAdmin } = require("../middlewares/autenticacao");
const ReservaController = require("../controllers/ReservaController");
const VooController = require("../controllers/VooController");

const rotas = Router();

rotas.get("/", VooController.listar);
rotas.get("/:id/reservas", ReservaController.listarPorVoo);
rotas.get("/:id", VooController.buscarPorId);
rotas.post("/", VooController.criar);
rotas.put("/:id", VooController.atualizar);
rotas.delete("/:id", somenteAdmin, VooController.remover);

module.exports = rotas;
