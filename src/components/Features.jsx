import Icon from "./Icon";
import "../styles/features.css";

const FUNCIONES = [
  { icono: "bolt", titulo: "Creación rápida", texto: "Tu servidor queda listo en pocos pasos." },
  { icono: "shield", titulo: "Protección DDoS", texto: "Tu servidor se mantiene en línea." },
  { icono: "speed", titulo: "Alto rendimiento", texto: "Pensado para jugar sin lag." },
  { icono: "dashboard", titulo: "Panel simple", texto: "Controlá todo desde un solo lugar." },
  { icono: "extension", titulo: "Mods y plugins", texto: "Elegí el software que prefieras." },
  { icono: "support_agent", titulo: "Soporte", texto: "Consultá tus dudas cuando las tengas." }
];

export default function Features() {
  return (
    <section className="features">
      <h2 className="features-title">¿Por qué elegir NexusHost?</h2>
      <p className="texto-suave">Rendimiento, estabilidad y facilidad de uso.</p>

      <div className="features-lista">
        {FUNCIONES.map((funcion) => (
          <div className="tarjeta tarjeta-hover feature-card" key={funcion.titulo}>
            <Icon nombre={funcion.icono} />
            <h3>{funcion.titulo}</h3>
            <p className="texto-suave">{funcion.texto}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
