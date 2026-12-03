import { useEffect, useState } from "react";
import api from "../api";
import { useAutenticacao } from "../autenticacao";
import Mensagem from "../components/Mensagem";

const formularioVazio = {
  voo_id: "",
  nome_passageiro: "",
  documento_passageiro: "",
  assento: "",
  status: "CONFIRMADA",
};

function Reservas() {
  const { ehAdmin } = useAutenticacao();
  const [reservas, setReservas] = useState([]);
  const [voos, setVoos] = useState([]);
  const [formulario, setFormulario] = useState(formularioVazio);
  const [idEmEdicao, setIdEmEdicao] = useState(null);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  async function carregarDados() {
    try {
      const [listaDeReservas, listaDeVoos] = await Promise.all([
        api("/reservas"),
        api("/voos"),
      ]);
      setReservas(listaDeReservas);
      setVoos(listaDeVoos);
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
      voo_id: Number(formulario.voo_id),
    };

    try {
      if (idEmEdicao) {
        await api(`/reservas/${idEmEdicao}`, {
          method: "PUT",
          body: JSON.stringify(dados),
        });
        setSucesso("Reserva atualizada com sucesso.");
      } else {
        await api("/reservas", {
          method: "POST",
          body: JSON.stringify(dados),
        });
        setSucesso("Reserva cadastrada com sucesso.");
      }

      limparFormulario();
      await carregarDados();
    } catch (erroDaApi) {
      setErro(erroDaApi.message);
    }
  }

  function editar(reserva) {
    setFormulario({
      voo_id: String(reserva.voo_id),
      nome_passageiro: reserva.nome_passageiro,
      documento_passageiro: reserva.documento_passageiro,
      assento: reserva.assento,
      status: reserva.status,
    });
    setIdEmEdicao(reserva.id);
    setErro("");
    setSucesso("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function remover(reserva) {
    const confirmou = window.confirm(`Remover a reserva ${reserva.codigo}?`);
    if (!confirmou) return;

    try {
      await api(`/reservas/${reserva.id}`, { method: "DELETE" });
      setSucesso("Reserva removida com sucesso.");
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
          <p className="rotulo">Passageiros</p>
          <h1>Reservas</h1>
        </div>
        <span>{reservas.length} cadastradas</span>
      </div>

      <div className="painel">
        <h2>{idEmEdicao ? "Editar reserva" : "Nova reserva"}</h2>

        <form className="formulario-grid" onSubmit={salvar}>
          <label className="campo-maior">
            Voo
            <select
              name="voo_id"
              onChange={alterarCampo}
              required
              value={formulario.voo_id}
            >
              <option value="">Selecione</option>
              {voos.map((voo) => (
                <option key={voo.id} value={voo.id}>
                  {voo.numero} — {voo.origem?.codigo} para {voo.destino?.codigo}
                </option>
              ))}
            </select>
          </label>
          <label className="campo-maior">
            Nome do passageiro
            <input
              name="nome_passageiro"
              onChange={alterarCampo}
              required
              value={formulario.nome_passageiro}
            />
          </label>
          <label>
            Documento
            <input
              name="documento_passageiro"
              onChange={alterarCampo}
              required
              value={formulario.documento_passageiro}
            />
          </label>
          <label>
            Assento
            <input
              maxLength="5"
              name="assento"
              onChange={alterarCampo}
              placeholder="12A"
              required
              value={formulario.assento}
            />
          </label>
          <label>
            Status
            <select name="status" onChange={alterarCampo} value={formulario.status}>
              <option value="CONFIRMADA">Confirmada</option>
              <option value="CHECK_IN">Check-in</option>
              <option value="CANCELADA">Cancelada</option>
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
        <h2>Reservas cadastradas</h2>
        <div className="tabela-container">
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Voo</th>
                <th>Passageiro</th>
                <th>Documento</th>
                <th>Assento</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {reservas.map((reserva) => (
                <tr key={reserva.id}>
                  <td><strong>{reserva.codigo}</strong></td>
                  <td>{reserva.voo?.numero}</td>
                  <td>{reserva.nome_passageiro}</td>
                  <td>{reserva.documento_passageiro}</td>
                  <td>{reserva.assento}</td>
                  <td><span className={`status status-${reserva.status.toLowerCase()}`}>{reserva.status}</span></td>
                  <td className="acoes-tabela">
                    <button className="botao-link" onClick={() => editar(reserva)} type="button">
                      Editar
                    </button>
                    {ehAdmin && (
                      <button className="botao-link perigo" onClick={() => remover(reserva)} type="button">
                        Remover
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {reservas.length === 0 && (
                <tr><td className="lista-vazia" colSpan="7">Nenhuma reserva cadastrada.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default Reservas;
