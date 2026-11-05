import { Link } from "react-router-dom";
import Icon from "./Icon";
import "../styles/navbar.css";

export default function Navbar({ usuario }) {
  return (
    <nav className="navbar">
      <Link className="navbar-logo" to="/">
        <Icon nombre="token" /> NexusHost
      </Link>

      <div className="navbar-menu">
        <Link to="/">Inicio</Link>
        <Link to="/plans">Planes</Link>
        {usuario ? (
          <Link className="btn btn-primary" to="/dashboard">Mi panel</Link>
        ) : (
          <Link to="/login">Ingresar</Link>
        )}
        {!usuario && <Link className="btn btn-primary" to="/registro">Crear cuenta</Link>}
      </div>
    </nav>
  );
}
