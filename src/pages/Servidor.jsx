import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { API_URL, conToken } from "../config";
import PanelLayout from "../components/PanelLayout";
import TarjetaMetrica from "../components/TarjetaMetrica";
import EstadoServidor from "../components/EstadoServidor";
import Icon from "../components/Icon";
import "../styles/servidor.css";

export default function Servidor({ usuario, onLogout }) {
  const { id } = useParams(); // id de la dirección, ejemplo: /servidores/7
  const navigate = useNavigate();
  const [servidor, setServidor] = useState(null);
  const [estado, setEstado] = useState("");
  const [lineas, setLineas] = useState(["Servidor listo"]); // consola simulada
  const [comando, setComando] = useState("");

  useEffect(() => {
    axios.get(`${API_URL}/servidores/${id}`, conToken()).then((respuesta) => {
      setServidor(respuesta.data);
      setEstado(respuesta.data.estado);
    });
  }, [id]);

  const cambiarEstado = async (nuevoEstado) => {
    await axios.put(`${API_URL}/servidores/${id}`, { estado: nuevoEstado }, conToken());
    setEstado(nuevoEstado);
    setLineas(lineas.concat(`Estado del servidor: ${nuevoEstado}`));
  };

  const enviarComando = (e) => {
    e.preventDefault();
    setLineas(lineas.concat(`> ${comando}`));
    setComando("");
  };

  const eliminar = async () => {
    await axios.delete(`${API_URL}/servidores/${id}`, conToken());
    navigate("/dashboard");
  };

  if (!servidor) {
    return null;
  }

  return (
    <PanelLayout
      titulo={servidor.nombre_servidor}
      subtitulo="Panel de tu servidor simulado."
      usuario={usuario}
      onLogout={onLogout}
    >
      <section className="tarjeta servidor-cabecera">
        <div>
          <EstadoServidor estado={estado} />
          <h2>{servidor.nombre_servidor}</h2>
          <p className="texto-suave">{servidor.ip}:{servidor.puerto}</p>
        </div>

        <div className="servidor-acciones">
          <button className="btn btn-primary" onClick={() => cambiarEstado("encendido")}>
            <Icon nombre="play_arrow" /> Iniciar
          </button>
          <button className="btn btn-secondary" onClick={() => cambiarEstado("apagado")}>
            <Icon nombre="stop" /> Detener
          </button>
          <button className="btn btn-danger" onClick={eliminar}>
            <Icon nombre="delete" /> Eliminar
          </button>
        </div>
      </section>

      <section className="metricas">
        <TarjetaMetrica icono="memory" titulo="Uso de CPU (simulado)" valor={estado === "encendido" ? "12%" : "0%"} />
        <TarjetaMetrica icono="memory_alt" titulo="RAM del plan" valor={`${servidor.ram_gb} GB`} />
        <TarjetaMetrica icono="group" titulo="Jugadores (simulado)" valor={`0/${servidor.max_jugadores}`} />
      </section>

      <div className="servidor-columnas">
        <section className="consola">
          <h3>Consola del servidor</h3>

          <div className="consola-salida">
            {lineas.map((linea, indice) => (
              <p key={indice}>{linea}</p>
            ))}
          </div>

          <form className="consola-entrada" onSubmit={enviarComando}>
            <input
              className="entrada"
              placeholder="Escribí un comando..."
              value={comando}
              onChange={(e) => setComando(e.target.value)}
            />
            <button className="btn btn-secondary">Enviar</button>
          </form>
        </section>

        <section className="tarjeta servidor-detalles">
          <h3>Detalles</h3>
          <p><span className="texto-suave">Plan</span> {servidor.plan}</p>
          <p><span className="texto-suave">Software</span> {servidor.tipo_software} {servidor.version}</p>
          <p><span className="texto-suave">Edición</span> {servidor.edicion}</p>
          <p><span className="texto-suave">Ubicación</span> {servidor.ciudad}</p>
          <p><span className="texto-suave">Disco</span> {servidor.almacenamiento_gb} GB</p>
          <p><span className="texto-suave">Propietario</span> {servidor.propietario}</p>
        </section>
      </div>
    </PanelLayout>
  );
}
