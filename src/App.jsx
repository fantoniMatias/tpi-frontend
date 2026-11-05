import { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Plans from "./pages/Plans";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Dashboard from "./pages/Dashboard";
import Servidor from "./pages/Servidor";
import CrearServidor from "./pages/CrearServidor";
import Admin from "./pages/Admin";

export default function App() {
  // Si hay un usuario guardado sigue la sesión. Si no, queda en null
  const [usuario, setUsuario] = useState(JSON.parse(localStorage.getItem("usuario")));
  const navigate = useNavigate();

  const handleBuy = () => navigate(usuario ? "/crear-servidor" : "/login");

  const handleLoginSuccess = (datosUsuario, token) => {
    localStorage.setItem("usuario", JSON.stringify(datosUsuario));
    localStorage.setItem("token", token);
    setUsuario(datosUsuario);
    navigate(datosUsuario.rol === "admin" ? "/admin" : "/dashboard");
  };

  const handleLogout = () => {
    localStorage.clear();
    setUsuario(null);
    navigate("/login");
  };

  // Muestra la página solo si hay sesión
  const privada = (pagina) => (usuario ? pagina : <Navigate to="/login" />);

  return (
    <Routes>
      <Route path="/" element={<Home usuario={usuario} onBuy={handleBuy} />} />
      <Route path="/plans" element={<Plans usuario={usuario} onBuy={handleBuy} />} />
      <Route path="/login" element={<Login onLoginSuccess={handleLoginSuccess} />} />
      <Route path="/registro" element={<Registro />} />
      <Route path="/dashboard" element={privada(<Dashboard usuario={usuario} onLogout={handleLogout} />)} />
      <Route path="/servidores/:id" element={privada(<Servidor usuario={usuario} onLogout={handleLogout} />)} />
      <Route path="/crear-servidor" element={privada(<CrearServidor usuario={usuario} onLogout={handleLogout} />)} />
      <Route
        path="/admin"
        element={usuario && usuario.rol === "admin" ? <Admin usuario={usuario} onLogout={handleLogout} /> : <Navigate to="/login" />}
      />
    </Routes>
  );
}
