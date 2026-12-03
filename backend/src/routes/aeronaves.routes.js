const { Router } = require("express");
const { somenteAdmin } = require("../middlewares/autenticacao");
const AeronaveController = require("../controllers/AeronaveController");

const rotas = Router();

rotas.get("/", AeronaveController.listar);
rotas.get("/:id", AeronaveController.buscarPorId);
rotas.post("/", AeronaveController.criar);
rotas.put("/:id", AeronaveController.atualizar);
rotas.delete("/:id", somenteAdmin, AeronaveController.remover);

module.exports = rotas;
