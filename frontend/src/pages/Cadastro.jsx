import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { useAutenticacao } from "../autenticacao";
import Mensagem from "../components/Mensagem";

function Cadastro() {
  const { usuario, cadastrar } = useAutenticacao();
  const navegar = useNavigate();
  const [formulario, setFormulario] = useState({
    nome: "",
    email: "",
    senha: "",
    confirmacao: "",
  });
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  if (usuario) return <Navigate replace to="/" />;

  function alterarCampo(evento) {
    const { name, value } = evento.target;
    setFormulario({ ...formulario, [name]: value });
  }

  async function enviar(evento) {
    evento.preventDefault();
    setErro("");

    if (formulario.senha !== formulario.confirmacao) {
      setErro("A confirmação da senha não confere.");
      return;
    }

    setEnviando(true);

    try {
      await cadastrar({
        nome: formulario.nome,
        email: formulario.email,
        senha: formulario.senha,
      });
      navegar("/", { replace: true });
    } catch (erroDaApi) {
      setErro(erroDaApi.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section className="painel painel-acesso">
      <p className="rotulo">Novo usuário</p>
      <h1>Criar login</h1>
      <p className="texto-apoio">Novas contas são criadas como usuário comum.</p>

      <form className="formulario-acesso" onSubmit={enviar}>
        <label>
          Nome
          <input
            autoComplete="name"
            name="nome"
            onChange={alterarCampo}
            required
            value={formulario.nome}
          />
        </label>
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
            autoComplete="new-password"
            minLength="6"
            name="senha"
            onChange={alterarCampo}
            required
            type="password"
            value={formulario.senha}
          />
        </label>
        <label>
          Confirmar senha
          <input
            autoComplete="new-password"
            minLength="6"
            name="confirmacao"
            onChange={alterarCampo}
            required
            type="password"
            value={formulario.confirmacao}
          />
        </label>

        <button className="botao botao-primario" disabled={enviando} type="submit">
          {enviando ? "Criando..." : "Criar conta"}
        </button>
      </form>

      <Mensagem erro={erro} />

      <p className="texto-alternativo">
        Já possui conta? <Link to="/login">Entrar</Link>
      </p>
    </section>
  );
}

export default Cadastro;
