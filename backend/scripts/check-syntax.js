const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const raiz = path.resolve(__dirname, "..");

function listarArquivosJavaScript(diretorio) {
  return fs.readdirSync(diretorio, { withFileTypes: true }).flatMap((item) => {
    const caminho = path.join(diretorio, item.name);

    if (item.isDirectory()) {
      if (item.name === "node_modules") return [];
      return listarArquivosJavaScript(caminho);
    }

    return item.isFile() && item.name.endsWith(".js") ? [caminho] : [];
  });
}

const arquivos = listarArquivosJavaScript(raiz);

arquivos.forEach((arquivo) => {
  execFileSync(process.execPath, ["--check", arquivo], { stdio: "inherit" });
});

console.log(`${arquivos.length} arquivos JavaScript verificados com sucesso.`);
