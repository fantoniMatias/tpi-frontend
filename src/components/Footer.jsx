import { Link } from "react-router-dom";
import Icon from "./Icon";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-columnas">
        <div className="footer-marca">
          <Link className="navbar-logo" to="/">
            <Icon nombre="token" /> NexusHost
          </Link>
          <p className="texto-suave">Creá y administrá tu servidor de Minecraft en minutos.</p>
        </div>

        <div className="footer-columna">
          <h4>Navegación</h4>
          <Link to="/">Inicio</Link>
          <Link to="/plans">Planes</Link>
          <Link to="/login">Ingresar</Link>
          <Link to="/registro">Crear cuenta</Link>
        </div>

        <div className="footer-columna">
          <h4>Servicios</h4>
          <Link to="/crear-servidor">Crear servidor</Link>
          <Link to="/servidor-personalizado">Servidor personalizado</Link>
          <span>Java y Bedrock</span>
          <span>Vanilla, Paper, Forge y Fabric</span>
        </div>

        <div className="footer-columna">
          <h4>Ubicaciones</h4>
          <span>Buenos Aires, Argentina</span>
          <span>São Paulo, Brasil</span>
          <span>Miami, Estados Unidos</span>
          <span>Frankfurt, Alemania</span>
        </div>
      </div>

      <p className="footer-copy">
        © 2026 NexusHost. Plataforma simulada, proyecto escolar. No afiliado con Mojang.
      </p>
    </footer>
  );
}
