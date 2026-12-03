const { Router } = require("express");
const { autenticar } = require("../middlewares/autenticacao");
const autenticacaoRoutes = require("./autenticacao.routes");
const usuariosRoutes = require("./usuarios.routes");
const aeroportosRoutes = require("./aeroportos.routes");
const aeronavesRoutes = require("./aeronaves.routes");
const voosRoutes = require("./voos.routes");
const reservasRoutes = require("./reservas.routes");

const rotas = Router();

// Rotas públicas
rotas.get("/", (requisicao, resposta) => {
  resposta.json({
    nome: "AeroGestor API",
    status: "online",
  });
});

rotas.use("/auth", autenticacaoRoutes);

// A partir daqui, todas as rotas exigem um token JWT válido.
rotas.use(autenticar);

rotas.use("/usuarios", usuariosRoutes);
rotas.use("/aeroportos", aeroportosRoutes);
rotas.use("/aeronaves", aeronavesRoutes);
rotas.use("/voos", voosRoutes);
rotas.use("/reservas", reservasRoutes);

module.exports = rotas;
