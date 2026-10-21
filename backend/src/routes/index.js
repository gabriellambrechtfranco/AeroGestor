const { Router } = require("express");
const aeroportosRoutes = require("./aeroportos.routes");
const aeronavesRoutes = require("./aeronaves.routes");
const voosRoutes = require("./voos.routes");
const reservasRoutes = require("./reservas.routes");

const rotas = Router();

rotas.get("/", (requisicao, resposta) => {
  resposta.json({
    nome: "AeroGestor API",
    status: "online",
  });
});

rotas.use("/aeroportos", aeroportosRoutes);
rotas.use("/aeronaves", aeronavesRoutes);
rotas.use("/voos", voosRoutes);
rotas.use("/reservas", reservasRoutes);

module.exports = rotas;
