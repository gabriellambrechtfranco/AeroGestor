import { Route, Routes } from "react-router";
import Cabecalho from "./components/Cabecalho";
import Aeronaves from "./pages/Aeronaves";
import Aeroportos from "./pages/Aeroportos";
import Inicio from "./pages/Inicio";
import NaoEncontrada from "./pages/NaoEncontrada";
import Reservas from "./pages/Reservas";
import Voos from "./pages/Voos";

function App() {
  return (
    <>
      <Cabecalho />

      <main className="conteudo">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/aeroportos" element={<Aeroportos />} />
          <Route path="/aeronaves" element={<Aeronaves />} />
          <Route path="/voos" element={<Voos />} />
          <Route path="/reservas" element={<Reservas />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
