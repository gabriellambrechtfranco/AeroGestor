import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { useAutenticacao } from "../autenticacao";
import Mensagem from "../components/Mensagem";

function Login() {
  const { usuario, entrar } = useAutenticacao();
  const navegar = useNavigate();
  const local = useLocation();
  const [formulario, setFormulario] = useState({ email: "", senha: "" });
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const destino = local.state?.origem || "/";

  if (usuario) return <Navigate replace to={destino} />;

  function alterarCampo(evento) {
    const { name, value } = evento.target;
    setFormulario({ ...formulario, [name]: value });
  }

  async function enviar(evento) {
    evento.preventDefault();
    setErro("");
    setEnviando(true);

    try {
      await entrar(formulario.email, formulario.senha);
      navegar(destino, { replace: true });
    } catch (erroDaApi) {
      setErro(erroDaApi.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section className="painel painel-acesso">
      <p className="rotulo">Acesso restrito</p>
      <h1>Entrar no AeroGestor</h1>
      <p className="texto-apoio">Informe seu e-mail e senha para acessar os cadastros.</p>

      <form className="formulario-acesso" onSubmit={enviar}>
        <label>
          E-mail
          <input
            autoComplete="email"
            name="email"
            onChange={alterarCampo}
            required
            type="email"
            value={formulario.email}
          />
        </label>
        <label>
          Senha
          <input
            autoComplete="current-password"
            name="senha"
            onChange={alterarCampo}
            required
            type="password"
            value={formulario.senha}
          />
        </label>

        <button className="botao botao-primario" disabled={enviando} type="submit">
          {enviando ? "Entrando..." : "Entrar"}
        </button>
      </form>

      <Mensagem erro={erro} />

      <p className="texto-alternativo">
        Ainda não tem conta? <Link to="/cadastro">Crie seu login</Link>
      </p>
    </section>
  );
}

export default Login;
