import { Link } from "react-router-dom";
import "../styles/hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-contenido">
        <h1 className="hero-title">
          Creá tu mundo.
          <br />
          <span className="hero-highlight">Jugá sin lag.</span>
        </h1>

        <p className="texto-suave">
          Creá y administrá tu servidor de Minecraft en minutos, sin conocimientos técnicos.
        </p>

        <div className="hero-actions">
          <Link className="btn btn-primary" to="/registro">Empezar ahora</Link>
          <Link className="btn btn-secondary" to="/plans">Ver planes</Link>
        </div>
      </div>
    </section>
  );
}
