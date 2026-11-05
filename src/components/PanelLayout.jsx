import { Link, NavLink } from "react-router-dom";
import Icon from "./Icon";
import "../styles/panel-layout.css";

// Marco de las páginas privadas. "children" es el contenido de cada página
export default function PanelLayout({ titulo, subtitulo, usuario, onLogout, children }) {
  return (
    <div className="panel">
      <aside className="panel-menu">
        <Link className="panel-logo" to="/">
          <Icon nombre="token" /> NexusHost
        </Link>

        <nav className="panel-links">
          <NavLink className="panel-link" to="/dashboard">
            <Icon nombre="dashboard" /> Mis servidores
          </NavLink>
          <NavLink className="panel-link" to="/crear-servidor">
            <Icon nombre="add_circle" /> Crear servidor
          </NavLink>
          <NavLink className="panel-link" to="/plans">
            <Icon nombre="payments" /> Planes
          </NavLink>
          {usuario.rol === "admin" && (
            <NavLink className="panel-link" to="/admin">
              <Icon nombre="admin_panel_settings" /> Administración
            </NavLink>
          )}
        </nav>

        <div className="panel-usuario">
          <strong>{usuario.username}</strong>
          <button className="panel-salir" onClick={onLogout} title="Cerrar sesión">
            <Icon nombre="logout" />
          </button>
        </div>
      </aside>

      <main className="panel-principal">
        <h1>{titulo}</h1>
        <p className="texto-suave">{subtitulo}</p>
        <div className="panel-contenido">{children}</div>
      </main>
    </div>
  );
}
