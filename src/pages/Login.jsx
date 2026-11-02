import { useState } from "react";

export default function Login({ onLoginSuccess, setCurrentPage }) {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Login:", formData);

    // Simulación de login correcto
    onLoginSuccess();
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <form onSubmit={handleSubmit} style={{ width: "300px" }}>
        <h2>Iniciar sesión</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Contraseña"
          value={formData.password}
          onChange={handleChange}
        />

        <button type="submit">Entrar</button>

        <button type="button" onClick={() => setCurrentPage("home")}>
          Volver al inicio
        </button>
      </form>
    </div>
  );
}

