import { useEffect, useState } from "react";
import api from "../api";
import { useAutenticacao } from "../autenticacao";
import Mensagem from "../components/Mensagem";

const formularioVazio = {
  prefixo: "",
  fabricante: "",
  modelo: "",
  capacidade: "",
};

function Aeronaves() {
  const { ehAdmin } = useAutenticacao();
  const [aeronaves, setAeronaves] = useState([]);
  const [formulario, setFormulario] = useState(formularioVazio);
  const [idEmEdicao, setIdEmEdicao] = useState(null);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  async function carregarAeronaves() {
    try {
      setAeronaves(await api("/aeronaves"));
    } catch (erroDaApi) {
      setErro(erroDaApi.message);
    }
  }

  useEffect(() => {
    carregarAeronaves();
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

    const dados = {
      ...formulario,
      capacidade: Number(formulario.capacidade),
    };

    try {
      if (idEmEdicao) {
        await api(`/aeronaves/${idEmEdicao}`, {
          method: "PUT",
          body: JSON.stringify(dados),
        });
        setSucesso("Aeronave atualizada com sucesso.");
      } else {
        await api("/aeronaves", {
          method: "POST",
          body: JSON.stringify(dados),
        });
        setSucesso("Aeronave cadastrada com sucesso.");
      }

      limparFormulario();
      await carregarAeronaves();
    } catch (erroDaApi) {
      setErro(erroDaApi.message);
    }
  }

  function editar(aeronave) {
    setFormulario({
      prefixo: aeronave.prefixo,
      fabricante: aeronave.fabricante,
      modelo: aeronave.modelo,
      capacidade: String(aeronave.capacidade),
    });
    setIdEmEdicao(aeronave.id);
    setErro("");
    setSucesso("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function remover(aeronave) {
    const confirmou = window.confirm(`Remover a aeronave ${aeronave.prefixo}?`);
    if (!confirmou) return;

    try {
      await api(`/aeronaves/${aeronave.id}`, { method: "DELETE" });
      setSucesso("Aeronave removida com sucesso.");
      setErro("");
      await carregarAeronaves();
    } catch (erroDaApi) {
      setErro(erroDaApi.message);
      setSucesso("");
    }
  }

  return (
    <section>
      <div className="titulo-pagina">
        <div>
          <p className="rotulo">Frota</p>
          <h1>Aeronaves</h1>
        </div>
        <span>{aeronaves.length} cadastradas</span>
      </div>

      <div className="painel">
        <h2>{idEmEdicao ? "Editar aeronave" : "Nova aeronave"}</h2>

        <form className="formulario-grid" onSubmit={salvar}>
          <label>
            Prefixo
            <input
              name="prefixo"
              onChange={alterarCampo}
              placeholder="PR-AGT"
              required
              value={formulario.prefixo}
            />
          </label>
          <label>
            Fabricante
            <input
              name="fabricante"
              onChange={alterarCampo}
              placeholder="Embraer"
              required
              value={formulario.fabricante}
            />
          </label>
          <label>
            Modelo
            <input
              name="modelo"
              onChange={alterarCampo}
              placeholder="E195-E2"
              required
              value={formulario.modelo}
            />
          </label>
          <label>
            Capacidade
            <input
              min="1"
              name="capacidade"
              onChange={alterarCampo}
              required
              type="number"
              value={formulario.capacidade}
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
        <h2>Aeronaves cadastradas</h2>
        <div className="tabela-container">
          <table>
            <thead>
              <tr>
                <th>Prefixo</th>
                <th>Fabricante</th>
                <th>Modelo</th>
                <th>Capacidade</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {aeronaves.map((aeronave) => (
                <tr key={aeronave.id}>
                  <td><strong>{aeronave.prefixo}</strong></td>
                  <td>{aeronave.fabricante}</td>
                  <td>{aeronave.modelo}</td>
                  <td>{aeronave.capacidade} passageiros</td>
                  <td className="acoes-tabela">
                    <button className="botao-link" onClick={() => editar(aeronave)} type="button">
                      Editar
                    </button>
                    {ehAdmin && (
                      <button className="botao-link perigo" onClick={() => remover(aeronave)} type="button">
                        Remover
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {aeronaves.length === 0 && (
                <tr><td className="lista-vazia" colSpan="5">Nenhuma aeronave cadastrada.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default Aeronaves;
