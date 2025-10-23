import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import UsuarioRegistrar from "./pages/UsuarioRegistrar";

function App(){

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/usuario-registrar" element={<UsuarioRegistrar />} />
      </Routes>
    </BrowserRouter>
  );

}

export default App;