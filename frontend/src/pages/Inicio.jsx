import { useEffect, useState } from "react";
import { Link } from "react-router";
import api from "../api";

function Inicio() {
  const [resumo, setResumo] = useState({
    aeroportos: 0,
    aeronaves: 0,
    voos: 0,
    reservas: 0,
  });
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarResumo() {
      try {
        const [aeroportos, aeronaves, voos, reservas] = await Promise.all([
          api("/aeroportos"),
          api("/aeronaves"),
          api("/voos"),
          api("/reservas"),
        ]);

        setResumo({
          aeroportos: aeroportos.length,
          aeronaves: aeronaves.length,
          voos: voos.length,
          reservas: reservas.length,
        });
      } catch (erroDaApi) {
        setErro("Não foi possível carregar o resumo. Confira se a API está ligada.");
      }
    }

    carregarResumo();
  }, []);

  return (
    <section>
      <div className="apresentacao">
        <p className="rotulo">Sistema de gestão aérea</p>
        <h1>Visão geral do AeroGestor</h1>
        <p>
          Cadastre a estrutura dos voos e gerencie os passageiros de cada viagem.
        </p>
      </div>

      {erro && <p className="mensagem mensagem-erro">{erro}</p>}

      <div className="resumo-grid">
        <Link className="resumo-card" to="/aeroportos">
          <span>Aeroportos</span>
          <strong>{resumo.aeroportos}</strong>
        </Link>
        <Link className="resumo-card" to="/aeronaves">
          <span>Aeronaves</span>
          <strong>{resumo.aeronaves}</strong>
        </Link>
        <Link className="resumo-card" to="/voos">
          <span>Voos</span>
          <strong>{resumo.voos}</strong>
        </Link>
        <Link className="resumo-card" to="/reservas">
          <span>Reservas</span>
          <strong>{resumo.reservas}</strong>
        </Link>
      </div>

      <div className="painel informacao">
        <h2>Como utilizar</h2>
        <ol>
          <li>Cadastre os aeroportos de origem e destino.</li>
          <li>Cadastre as aeronaves e suas capacidades.</li>
          <li>Crie os voos relacionando aeroportos e aeronaves.</li>
          <li>Registre as reservas dos passageiros.</li>
        </ol>
      </div>
    </section>
  );
}

export default Inicio;
