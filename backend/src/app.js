const cors = require("cors");
const express = require("express");
const AppError = require("./errors/AppError");
const errorHandler = require("./middlewares/errorHandler");
const rotas = require("./routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", rotas);

app.use((requisicao, resposta, proximo) => {
  proximo(new AppError("Rota não encontrada.", 404));
});

app.use(errorHandler);

module.exports = app;
