import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../config";
import "../styles/auth.css";

export default function Login({ onLoginSuccess }) {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const respuesta = await axios.post(`${API_URL}/login`, { username: usuario, password });
      onLoginSuccess(respuesta.data.usuario, respuesta.data.token);
    } catch {
      setError("Usuario o contraseña incorrectos");
    }
  };

  return (
    <div className="auth-page">
      <form className="tarjeta auth-form" onSubmit={handleSubmit}>
        <Link className="auth-marca" to="/">NexusHost</Link>
        <h1>Acceso a la cuenta</h1>
        <p className="texto-suave">Gestioná tus servidores en un solo lugar.</p>

        <div className="campo">
          <label>Usuario o email</label>
          <input
            className="entrada"
            placeholder="steve@minecraft.com"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
          />
        </div>

        <div className="campo">
          <label>Contraseña</label>
          <input
            className="entrada"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <p className="mensaje-error">{error}</p>}

        <button className="btn btn-primary btn-block">Iniciar sesión</button>

        <p className="auth-pie texto-suave">
          ¿Todavía no tenés cuenta? <Link to="/registro">Registrate ahora</Link>
        </p>
      </form>
    </div>
  );
}
