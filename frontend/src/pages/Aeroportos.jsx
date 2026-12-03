import { useEffect, useState } from "react";
import api from "../api";
import { useAutenticacao } from "../autenticacao";
import Mensagem from "../components/Mensagem";

const formularioVazio = {
  codigo: "",
  nome: "",
  cidade: "",
  pais: "Brasil",
};

function Aeroportos() {
  const { ehAdmin } = useAutenticacao();
  const [aeroportos, setAeroportos] = useState([]);
  const [formulario, setFormulario] = useState(formularioVazio);
  const [idEmEdicao, setIdEmEdicao] = useState(null);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  async function carregarAeroportos() {
    try {
      setAeroportos(await api("/aeroportos"));
    } catch (erroDaApi) {
      setErro(erroDaApi.message);
    }
  }

  useEffect(() => {
    carregarAeroportos();
  }, []);

  function alterarCampo(evento) {
    const { name, value } = evento.target;
    setFormulario({ ...formulario, [name]: value });
  }

  function limparFormulario() {
    setFormulario(formularioVazio);
    setIdEmEdicao(null);
  }

  async function salvar(evento) {
    evento.preventDefault();
    setErro("");
    setSucesso("");

    try {
      if (idEmEdicao) {
        await api(`/aeroportos/${idEmEdicao}`, {
          method: "PUT",
          body: JSON.stringify(formulario),
        });
        setSucesso("Aeroporto atualizado com sucesso.");
      } else {
        await api("/aeroportos", {
          method: "POST",
          body: JSON.stringify(formulario),
        });
        setSucesso("Aeroporto cadastrado com sucesso.");
      }

      limparFormulario();
      await carregarAeroportos();
    } catch (erroDaApi) {
      setErro(erroDaApi.message);
    }
  }

  function editar(aeroporto) {
    setFormulario({
      codigo: aeroporto.codigo,
      nome: aeroporto.nome,
      cidade: aeroporto.cidade,
      pais: aeroporto.pais,
    });
    setIdEmEdicao(aeroporto.id);
    setErro("");
    setSucesso("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function remover(aeroporto) {
    const confirmou = window.confirm(`Remover o aeroporto ${aeroporto.codigo}?`);
    if (!confirmou) return;

    try {
      await api(`/aeroportos/${aeroporto.id}`, { method: "DELETE" });
      setSucesso("Aeroporto removido com sucesso.");
      setErro("");
      await carregarAeroportos();
    } catch (erroDaApi) {
      setErro(erroDaApi.message);
      setSucesso("");
    }
  }

  return (
    <section>
      <div className="titulo-pagina">
        <div>
          <p className="rotulo">Cadastro base</p>
          <h1>Aeroportos</h1>
        </div>
        <span>{aeroportos.length} cadastrados</span>
      </div>

      <div className="painel">
        <h2>{idEmEdicao ? "Editar aeroporto" : "Novo aeroporto"}</h2>

        <form className="formulario-grid" onSubmit={salvar}>
          <label>
            Código
            <input
              maxLength="3"
              name="codigo"
              onChange={alterarCampo}
              placeholder="POA"
              required
              value={formulario.codigo}
            />
          </label>
          <label className="campo-maior">
            Nome
            <input
              name="nome"
              onChange={alterarCampo}
              placeholder="Aeroporto Internacional..."
              required
              value={formulario.nome}
            />
          </label>
          <label>
            Cidade
            <input
              name="cidade"
              onChange={alterarCampo}
              required
              value={formulario.cidade}
            />
          </label>
          <label>
            País
            <input
              name="pais"
              onChange={alterarCampo}
              required
              value={formulario.pais}
            />
          </label>

          <div className="acoes-formulario">
            <button className="botao botao-primario" type="submit">
              {idEmEdicao ? "Salvar alterações" : "Cadastrar"}
            </button>
            {idEmEdicao && (
              <button className="botao botao-secundario" onClick={limparFormulario} type="button">
                Cancelar
              </button>
            )}
          </div>
        </form>

        <Mensagem erro={erro} sucesso={sucesso} />
      </div>

      <div className="painel tabela-painel">
        <h2>Aeroportos cadastrados</h2>
        <div className="tabela-container">
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Nome</th>
                <th>Cidade</th>
                <th>País</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {aeroportos.map((aeroporto) => (
                <tr key={aeroporto.id}>
                  <td><strong>{aeroporto.codigo}</strong></td>
                  <td>{aeroporto.nome}</td>
                  <td>{aeroporto.cidade}</td>
                  <td>{aeroporto.pais}</td>
                  <td className="acoes-tabela">
                    <button className="botao-link" onClick={() => editar(aeroporto)} type="button">
                      Editar
                    </button>
                    {ehAdmin && (
                      <button className="botao-link perigo" onClick={() => remover(aeroporto)} type="button">
                        Remover
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {aeroportos.length === 0 && (
                <tr><td className="lista-vazia" colSpan="5">Nenhum aeroporto cadastrado.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default Aeroportos;
