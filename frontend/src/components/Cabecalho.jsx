import { NavLink } from "react-router";

function Cabecalho() {
  function classeDoLink({ isActive }) {
    return isActive ? "menu-link ativo" : "menu-link";
  }

  return (
    <header className="cabecalho">
      <nav className="menu" aria-label="Menu principal">
        <NavLink className="marca" to="/">
          <span className="marca-icone">✈</span>
          AeroGestor
        </NavLink>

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
      </nav>
    </header>
  );
}

export default Cabecalho;
