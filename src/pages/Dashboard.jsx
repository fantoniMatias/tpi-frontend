import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { API_URL, conToken } from "../config";
import PanelLayout from "../components/PanelLayout";
import EstadoServidor from "../components/EstadoServidor";
import "../styles/dashboard.css";

export default function Dashboard({ usuario, onLogout }) {
  const [servidores, setServidores] = useState([]);

  useEffect(() => {
    axios
      .get(`${API_URL}/servidores/mios`, conToken())
      .then((respuesta) => setServidores(respuesta.data));
  }, []);

  return (
    <PanelLayout
      titulo="Mis servidores"
      subtitulo="Elegí un servidor para administrarlo."
      usuario={usuario}
      onLogout={onLogout}
    >
      {servidores.length === 0 && <p className="texto-suave">Todavía no tenés servidores.</p>}

      <div className="servidores-lista">
        {servidores.map((servidor) => {
          // Uso simulado: encendido usa 12% de CPU (igual que en su panel) y 40% de la RAM
          const encendido = servidor.estado === "encendido";
          const cpu = encendido ? 12 : 0;
          const ram = encendido ? 40 : 0;

          return (
            <Link
              className="tarjeta tarjeta-hover servidor-tarjeta"
              to={`/servidores/${servidor.id_servidor}`}
              key={servidor.id_servidor}
            >
              <div className="servidor-tarjeta-cabecera">
                <EstadoServidor estado={servidor.estado} />
                <span className="texto-suave">{servidor.ip}:{servidor.puerto}</span>
              </div>
              <h3>{servidor.nombre_servidor}</h3>
              <p className="texto-suave">
                Plan {servidor.plan} · {servidor.ciudad} · {servidor.edicion} {servidor.version}
              </p>

              <div className="uso-fila">
                <span>CPU</span>
                <span>{cpu}%</span>
              </div>
              <div className="uso-barra">
                <div style={{ width: `${cpu}%` }}></div>
              </div>

              <div className="uso-fila">
                <span>RAM</span>
                <span>{(servidor.ram_gb * ram / 100).toFixed(1)} / {servidor.ram_gb} GB</span>
              </div>
              <div className="uso-barra">
                <div style={{ width: `${ram}%` }}></div>
              </div>
            </Link>
          );
        })}
      </div>
    </PanelLayout>
  );
}
