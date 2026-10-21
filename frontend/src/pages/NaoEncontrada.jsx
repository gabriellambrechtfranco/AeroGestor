import { Link } from "react-router";

function NaoEncontrada() {
  return (
    <section className="painel pagina-nao-encontrada">
      <p className="rotulo">Erro 404</p>
      <h1>Página não encontrada</h1>
      <p>O endereço informado não existe no AeroGestor.</p>
      <Link className="botao botao-primario" to="/">
        Voltar ao início
      </Link>
    </section>
  );
}

export default NaoEncontrada;
