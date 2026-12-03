import { Route, Routes } from "react-router";
import Cabecalho from "./components/Cabecalho";
import RotaProtegida from "./components/RotaProtegida";
import Aeronaves from "./pages/Aeronaves";
import Aeroportos from "./pages/Aeroportos";
import Cadastro from "./pages/Cadastro";
import Inicio from "./pages/Inicio";
import Login from "./pages/Login";
import MeusDados from "./pages/MeusDados";
import NaoEncontrada from "./pages/NaoEncontrada";
import Reservas from "./pages/Reservas";
import Voos from "./pages/Voos";

function App() {
  return (
    <>
      <Cabecalho />

      <main className="conteudo">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />

          <Route element={<RotaProtegida />}>
            <Route path="/" element={<Inicio />} />
            <Route path="/aeroportos" element={<Aeroportos />} />
            <Route path="/aeronaves" element={<Aeronaves />} />
            <Route path="/voos" element={<Voos />} />
            <Route path="/reservas" element={<Reservas />} />
            <Route path="/meus-dados" element={<MeusDados />} />
          </Route>

          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
