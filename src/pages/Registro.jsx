import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../config";
import "../styles/auth.css";

export default function Registro() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${API_URL}/registro`, { username, email, password });
      navigate("/login");
    } catch {
      setError("Faltan datos, o el usuario o email ya existe");
    }
  };

  return (
    <div className="auth-page">
      <form className="tarjeta auth-form" onSubmit={handleSubmit}>
        <Link className="auth-marca" to="/">NexusHost</Link>
        <h1>Crear cuenta</h1>
        <p className="texto-suave">Empezá a crear tus servidores.</p>

        <div className="campo">
          <label>Usuario</label>
          <input className="entrada" value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>

        <div className="campo">
          <label>Email</label>
          <input className="entrada" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div className="campo">
          <label>Contraseña</label>
          <input className="entrada" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>

        {error && <p className="mensaje-error">{error}</p>}

        <button className="btn btn-primary btn-block">Crear cuenta</button>

        <p className="auth-pie texto-suave">
          ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
        </p>
      </form>
    </div>
  );
}
