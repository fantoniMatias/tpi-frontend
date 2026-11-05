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
        {servidores.map((servidor) => (
          <Link
            className="tarjeta servidor-tarjeta"
            to={`/servidores/${servidor.id_servidor}`}
            key={servidor.id_servidor}
          >
            <EstadoServidor estado={servidor.estado} />
            <h3>{servidor.nombre_servidor}</h3>
            <p className="texto-suave">Plan {servidor.plan} · {servidor.ciudad}</p>
          </Link>
        ))}
      </div>
    </PanelLayout>
  );
}
