import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";
import "../styles/navbar.css";

export default function Navbar({ usuario, onLogout }) {
  // true cuando el menú de la cuenta está abierto
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <nav className="navbar">
      <Link className="navbar-logo" to="/">
        <Icon nombre="token" /> NexusHost
      </Link>

      <div className="navbar-menu">
        <Link to="/"><Icon nombre="home" /> Inicio</Link>
        <Link to="/plans"><Icon nombre="dns" /> Planes</Link>
        {usuario && <Link to="/crear-servidor"><Icon nombre="add_circle" /> Crear servidor</Link>}
      </div>

      {usuario ? (
        <div className="navbar-acciones">
          {usuario.rol === "admin" && (
            <Link className="btn btn-secondary" to="/admin/planes"><Icon nombre="edit_note" /> Gestionar planes</Link>
          )}
          <Link className="btn btn-primary" to="/dashboard">Mi panel</Link>

          <div className="navbar-cuenta">
            <button className="navbar-usuario" onClick={() => setMenuAbierto(!menuAbierto)}>
              {/* Avatar con la primera letra del usuario */}
              <span className="navbar-avatar">{usuario.username[0].toUpperCase()}</span>
              {usuario.username}
              <Icon nombre={menuAbierto ? "expand_less" : "expand_more"} />
            </button>

            {menuAbierto && (
              <div className="navbar-desplegable">
                <p className="texto-suave">{usuario.email}</p>
                <Link to="/dashboard"><Icon nombre="dashboard" /> Mis servidores</Link>
                {usuario.rol === "admin" && (
                  <Link to="/admin"><Icon nombre="admin_panel_settings" /> Administración</Link>
                )}
                <button onClick={onLogout}><Icon nombre="logout" /> Cerrar sesión</button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="navbar-acciones">
          <Link className="btn btn-secondary" to="/login">Ingresar</Link>
          <Link className="btn btn-primary" to="/registro">Crear cuenta</Link>
        </div>
      )}
    </nav>
  );
}
