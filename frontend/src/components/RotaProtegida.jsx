import { Navigate, Outlet, useLocation } from "react-router";
import { useAutenticacao } from "../autenticacao";

function RotaProtegida() {
  const { usuario, carregando, saiu } = useAutenticacao();
  const local = useLocation();

  if (carregando) {
    return <p className="carregando">Verificando sessão...</p>;
  }

  if (!usuario) {
    return <Navigate replace state={saiu ? null : { origem: local.pathname }} to="/login" />;
  }

  return <Outlet />;
}

export default RotaProtegida;
