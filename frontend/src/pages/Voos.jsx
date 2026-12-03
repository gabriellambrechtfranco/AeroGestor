import { useEffect, useState } from "react";
import api from "../api";
import { useAutenticacao } from "../autenticacao";
import Mensagem from "../components/Mensagem";

const formularioVazio = {
  numero: "",
  aeroporto_origem_id: "",
  aeroporto_destino_id: "",
  aeronave_id: "",
  partida: "",
  chegada: "",
  preco: "",
  status: "PROGRAMADO",
};

function dataParaCampo(valor) {
  const data = new Date(valor);
  data.setMinutes(data.getMinutes() - data.getTimezoneOffset());
  return data.toISOString().slice(0, 16);
}

function formatarData(valor) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(valor));
}

function formatarPreco(valor) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number(valor));
}

function Voos() {
  const { ehAdmin } = useAutenticacao();
  const [voos, setVoos] = useState([]);
  const [aeroportos, setAeroportos] = useState([]);
  const [aeronaves, setAeronaves] = useState([]);
  const [formulario, setFormulario] = useState(formularioVazio);
  const [idEmEdicao, setIdEmEdicao] = useState(null);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  async function carregarDados() {
    try {
      const [listaDeVoos, listaDeAeroportos, listaDeAeronaves] = await Promise.all([
        api("/voos"),
        api("/aeroportos"),
        api("/aeronaves"),
      ]);
      setVoos(listaDeVoos);
      setAeroportos(listaDeAeroportos);
      setAeronaves(listaDeAeronaves);
    } catch (erroDaApi) {
      setErro(erroDaApi.message);
    }
  }

  useEffect(() => {
    carregarDados();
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
      aeroporto_origem_id: Number(formulario.aeroporto_origem_id),
      aeroporto_destino_id: Number(formulario.aeroporto_destino_id),
      aeronave_id: Number(formulario.aeronave_id),
      partida: new Date(formulario.partida).toISOString(),
      chegada: new Date(formulario.chegada).toISOString(),
      preco: Number(formulario.preco),
    };

    try {
      if (idEmEdicao) {
        await api(`/voos/${idEmEdicao}`, {
          method: "PUT",
          body: JSON.stringify(dados),
        });
        setSucesso("Voo atualizado com sucesso.");
      } else {
        await api("/voos", {
          method: "POST",
          body: JSON.stringify(dados),
        });
        setSucesso("Voo cadastrado com sucesso.");
      }

      limparFormulario();
      await carregarDados();
    } catch (erroDaApi) {
      setErro(erroDaApi.message);
    }
  }

  function editar(voo) {
    setFormulario({
      numero: voo.numero,
      aeroporto_origem_id: String(voo.aeroporto_origem_id),
      aeroporto_destino_id: String(voo.aeroporto_destino_id),
      aeronave_id: String(voo.aeronave_id),
      partida: dataParaCampo(voo.partida),
      chegada: dataParaCampo(voo.chegada),
      preco: String(voo.preco),
      status: voo.status,
    });
    setIdEmEdicao(voo.id);
    setErro("");
    setSucesso("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function remover(voo) {
    const confirmou = window.confirm(
      `Remover o voo ${voo.numero} e suas reservas?`,
    );
    if (!confirmou) return;

    try {
      await api(`/voos/${voo.id}`, { method: "DELETE" });
      setSucesso("Voo removido com sucesso.");
      setErro("");
      await carregarDados();
    } catch (erroDaApi) {
      setErro(erroDaApi.message);
      setSucesso("");
    }
  }

  return (
    <section>
      <div className="titulo-pagina">
        <div>
          <p className="rotulo">Operação</p>
          <h1>Voos</h1>
        </div>
        <span>{voos.length} cadastrados</span>
      </div>

      <div className="painel">
        <h2>{idEmEdicao ? "Editar voo" : "Novo voo"}</h2>

        <form className="formulario-grid" onSubmit={salvar}>
          <label>
            Número
            <input
              name="numero"
              onChange={alterarCampo}
              placeholder="AG1001"
              required
              value={formulario.numero}
            />
          </label>
          <label>
            Aeronave
            <select
              name="aeronave_id"
              onChange={alterarCampo}
              required
              value={formulario.aeronave_id}
            >
              <option value="">Selecione</option>
              {aeronaves.map((aeronave) => (
                <option key={aeronave.id} value={aeronave.id}>
                  {aeronave.prefixo} — {aeronave.modelo}
                </option>
              ))}
            </select>
          </label>
          <label>
            Origem
            <select
              name="aeroporto_origem_id"
              onChange={alterarCampo}
              required
              value={formulario.aeroporto_origem_id}
            >
              <option value="">Selecione</option>
              {aeroportos.map((aeroporto) => (
                <option key={aeroporto.id} value={aeroporto.id}>
                  {aeroporto.codigo} — {aeroporto.cidade}
                </option>
              ))}
            </select>
          </label>
          <label>
            Destino
            <select
              name="aeroporto_destino_id"
              onChange={alterarCampo}
              required
              value={formulario.aeroporto_destino_id}
            >
              <option value="">Selecione</option>
              {aeroportos.map((aeroporto) => (
                <option key={aeroporto.id} value={aeroporto.id}>
                  {aeroporto.codigo} — {aeroporto.cidade}
                </option>
              ))}
            </select>
          </label>
          <label>
            Partida
            <input
              name="partida"
              onChange={alterarCampo}
              required
              type="datetime-local"
              value={formulario.partida}
            />
          </label>
          <label>
            Chegada
            <input
              name="chegada"
              onChange={alterarCampo}
              required
              type="datetime-local"
              value={formulario.chegada}
            />
          </label>
          <label>
            Preço
            <input
              min="0"
              name="preco"
              onChange={alterarCampo}
              required
              step="0.01"
              type="number"
              value={formulario.preco}
            />
          </label>
          <label>
            Status
            <select name="status" onChange={alterarCampo} value={formulario.status}>
              <option value="PROGRAMADO">Programado</option>
              <option value="EMBARQUE">Embarque</option>
              <option value="CONCLUIDO">Concluído</option>
              <option value="CANCELADO">Cancelado</option>
            </select>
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
        <h2>Voos cadastrados</h2>
        <div className="tabela-container">
          <table>
            <thead>
              <tr>
                <th>Voo</th>
                <th>Trecho</th>
                <th>Aeronave</th>
                <th>Partida</th>
                <th>Preço</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {voos.map((voo) => (
                <tr key={voo.id}>
                  <td><strong>{voo.numero}</strong></td>
                  <td>{voo.origem?.codigo} → {voo.destino?.codigo}</td>
                  <td>{voo.aeronave?.prefixo}</td>
                  <td>{formatarData(voo.partida)}</td>
                  <td>{formatarPreco(voo.preco)}</td>
                  <td><span className={`status status-${voo.status.toLowerCase()}`}>{voo.status}</span></td>
                  <td className="acoes-tabela">
                    <button className="botao-link" onClick={() => editar(voo)} type="button">
                      Editar
                    </button>
                    {ehAdmin && (
                      <button className="botao-link perigo" onClick={() => remover(voo)} type="button">
                        Remover
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {voos.length === 0 && (
                <tr><td className="lista-vazia" colSpan="7">Nenhum voo cadastrado.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default Voos;
