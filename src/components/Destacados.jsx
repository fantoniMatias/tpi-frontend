import { Link } from "react-router-dom";
import "../styles/destacados.css";

const SECCIONES = [
  {
    imagen: "/fondos/seccion-1.webp",
    titulo: "Servidores cerca tuyo",
    texto: "Elegí dónde vive tu servidor: Buenos Aires, São Paulo, Miami o Frankfurt. Mientras más cerca estén tus jugadores, menos ping y menos lag."
  },
  {
    imagen: "/fondos/seccion-2.webp",
    titulo: "Java o Bedrock, vos elegís",
    texto: "Jugá desde la PC o desde el celular y las consolas. Elegí el software que prefieras (Vanilla, Paper, Forge o Fabric) y la versión del juego."
  },
  {
    imagen: "/fondos/seccion-3.webp",
    titulo: "Armá tu servidor a medida",
    texto: "¿Ningún plan te convence? Elegí la RAM y el disco que necesitás y el precio se calcula al instante.",
    boton: true
  }
];

// Bloques de foto y texto. En CSS se alternan: foto a la izquierda, después a la derecha
export default function Destacados() {
  return (
    <section className="destacados">
      {SECCIONES.map((seccion) => (
        <div className="destacado" key={seccion.titulo}>
          <img className="destacado-imagen" src={seccion.imagen} alt={seccion.titulo} />

          <div className="destacado-texto">
            <h2>{seccion.titulo}</h2>
            <p className="texto-suave">{seccion.texto}</p>
            {seccion.boton && (
              <Link className="btn btn-primary" to="/servidor-personalizado">Armar mi servidor</Link>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
