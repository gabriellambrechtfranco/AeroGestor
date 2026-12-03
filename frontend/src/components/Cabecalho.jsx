import { NavLink, useNavigate } from "react-router";
import { useAutenticacao } from "../autenticacao";

function Cabecalho() {
  const { usuario, ehAdmin, sair } = useAutenticacao();
  const navegar = useNavigate();

  function classeDoLink({ isActive }) {
    return isActive ? "menu-link ativo" : "menu-link";
  }

  function encerrarSessao() {
    sair();
    navegar("/login", { replace: true });
  }

  return (
    <header className="cabecalho">
      <nav className="menu" aria-label="Menu principal">
        <NavLink className="marca" to="/">
          <span className="marca-icone">✈</span>
          AeroGestor
        </NavLink>

        {usuario ? (
          <>
            <div className="menu-links">
              <NavLink className={classeDoLink} end to="/">
                Início
              </NavLink>
              <NavLink className={classeDoLink} to="/aeroportos">
                Aeroportos
              </NavLink>
              <NavLink className={classeDoLink} to="/aeronaves">
                Aeronaves
              </NavLink>
              <NavLink className={classeDoLink} to="/voos">
                Voos
              </NavLink>
              <NavLink className={classeDoLink} to="/reservas">
                Reservas
              </NavLink>
            </div>

            <div className="menu-usuario">
              <NavLink className={classeDoLink} to="/meus-dados">
                {usuario.nome}
                <span className={ehAdmin ? "tipo-usuario admin" : "tipo-usuario"}>
                  {ehAdmin ? "Admin" : "Comum"}
                </span>
              </NavLink>
              <button className="menu-link botao-sair" onClick={encerrarSessao} type="button">
                Sair
              </button>
            </div>
          </>
        ) : (
          <div className="menu-links">
            <NavLink className={classeDoLink} to="/login">
              Entrar
            </NavLink>
            <NavLink className={classeDoLink} to="/cadastro">
              Criar conta
            </NavLink>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Cabecalho;
