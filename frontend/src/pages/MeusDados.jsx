import { useState } from "react";
import api from "../api";
import { useAutenticacao } from "../autenticacao";
import Mensagem from "../components/Mensagem";

function MeusDados() {
  const { usuario, ehAdmin, setUsuario } = useAutenticacao();
  const [formulario, setFormulario] = useState({
    nome: usuario.nome,
    email: usuario.email,
    senhaAtual: "",
    novaSenha: "",
    confirmacao: "",
  });
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  const exigeSenhaAtual = formulario.email !== usuario.email || Boolean(formulario.novaSenha);

  function alterarCampo(evento) {
    const { name, value } = evento.target;
    setFormulario({ ...formulario, [name]: value });
  }

  async function salvar(evento) {
    evento.preventDefault();
    setErro("");
    setSucesso("");

    if (formulario.novaSenha !== formulario.confirmacao) {
      setErro("A confirmação da nova senha não confere.");
      return;
    }

    try {
      const atualizado = await api("/usuarios/me", {
        method: "PUT",
        body: JSON.stringify({
          nome: formulario.nome,
          email: formulario.email,
          senhaAtual: formulario.senhaAtual,
          novaSenha: formulario.novaSenha,
        }),
      });

      setUsuario(atualizado);
      setFormulario({
        nome: atualizado.nome,
        email: atualizado.email,
        senhaAtual: "",
        novaSenha: "",
        confirmacao: "",
      });
      setSucesso("Dados atualizados com sucesso.");
    } catch (erroDaApi) {
      setErro(erroDaApi.message);
    }
  }

  return (
    <section>
      <div className="titulo-pagina">
        <div>
          <p className="rotulo">Minha conta</p>
          <h1>Meus dados</h1>
        </div>
        <span className={ehAdmin ? "tipo-usuario admin" : "tipo-usuario"}>
          {ehAdmin ? "Administrador" : "Usuário comum"}
        </span>
      </div>

      <div className="painel">
        <h2>Dados de login</h2>

        <form className="formulario-grid" onSubmit={salvar}>
          <label className="campo-maior">
            Nome
            <input name="nome" onChange={alterarCampo} required value={formulario.nome} />
          </label>
          <label className="campo-maior">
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
            Nova senha
            <input
              autoComplete="new-password"
              minLength="6"
              name="novaSenha"
              onChange={alterarCampo}
              placeholder="Opcional"
              type="password"
              value={formulario.novaSenha}
            />
          </label>
          <label>
            Confirmar nova senha
            <input
              autoComplete="new-password"
              name="confirmacao"
              onChange={alterarCampo}
              type="password"
              value={formulario.confirmacao}
            />
          </label>
          <label className="campo-maior">
            Senha atual
            <input
              autoComplete="current-password"
              name="senhaAtual"
              onChange={alterarCampo}
              placeholder={exigeSenhaAtual ? "Obrigatória para alterar e-mail ou senha" : ""}
              required={exigeSenhaAtual}
              type="password"
              value={formulario.senhaAtual}
            />
          </label>

          <div className="acoes-formulario">
            <button className="botao botao-primario" type="submit">
              Salvar alterações
            </button>
          </div>
        </form>

        <Mensagem erro={erro} sucesso={sucesso} />
      </div>
    </section>
  );
}

export default MeusDados;
