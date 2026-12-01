import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL, conToken } from "../config";
import PanelLayout from "../components/PanelLayout";
import Pago from "../components/Pago";
import "../styles/crear-servidor.css";

export default function ServidorPersonalizado({ usuario, onLogout }) {
  const navigate = useNavigate();
  const [ubicaciones, setUbicaciones] = useState([]);
  const [nombre, setNombre] = useState("");
  const [idUbicacion, setIdUbicacion] = useState("");
  const [ram, setRam] = useState(4);
  const [disco, setDisco] = useState(20);
  const [edicion, setEdicion] = useState("java");
  const [software, setSoftware] = useState("vanilla");
  const [version, setVersion] = useState("1.20.4");
  const [error, setError] = useState("");
  const [pagando, setPagando] = useState(false);

  useEffect(() => {
    axios.get(`${API_URL}/ubicaciones`).then((respuesta) => setUbicaciones(respuesta.data));
  }, []);

  // $1500 por GB de RAM y $50 por GB de disco. Se recalcula cada vez que cambia algo
  const precio = ram * 1500 + disco * 50;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (nombre === "" || idUbicacion === "") {
      setError("Completá el nombre y la ubicación");
      return;
    }

    setPagando(true);
  };

  // Se llama desde Pago al tocar "Confirmar compra"
  const confirmarCompra = async (metodo) => {
    const respuesta = await axios.post(
      `${API_URL}/servidores`,
      {
        nombre_servidor: nombre,
        id_ubicacion: idUbicacion,
        ram_gb: ram,
        almacenamiento_gb: disco,
        edicion,
        tipo_software: software,
        version,
        metodo_pago: metodo,
        monto: precio
      },
      conToken()
    );

    navigate(`/servidores/${respuesta.data.id_servidor}`);
  };

  return (
    <PanelLayout
      titulo="Servidor personalizado"
      subtitulo="Elegí la RAM y el disco que necesitás."
      usuario={usuario}
      onLogout={onLogout}
    >
      {pagando ? (
        <Pago
          nombre={nombre}
          detalle={`Personalizado - ${ram} GB de RAM y ${disco} GB de disco`}
          total={precio}
          onConfirmar={confirmarCompra}
          onVolver={() => setPagando(false)}
        />
      ) : (
      <form className="tarjeta crear" onSubmit={handleSubmit}>
        <div className="campo">
          <label>Nombre del servidor</label>
          <input className="entrada" value={nombre} onChange={(e) => setNombre(e.target.value)} />
        </div>

        <div className="campo">
          <label>Ubicación</label>
          <select className="entrada" value={idUbicacion} onChange={(e) => setIdUbicacion(e.target.value)}>
            <option value="">Elegí una ubicación</option>
            {ubicaciones.map((u) => (
              <option value={u.id_ubicacion} key={u.id_ubicacion}>{u.ciudad}</option>
            ))}
          </select>
        </div>

        <div className="campo">
          <label>Edición</label>
          <select className="entrada" value={edicion} onChange={(e) => setEdicion(e.target.value)}>
            <option value="java">Java (PC y Mac)</option>
            <option value="bedrock">Bedrock (celular y consolas)</option>
          </select>
        </div>

        <div className="campo">
          <label>Tipo de software</label>
          <select className="entrada" value={software} onChange={(e) => setSoftware(e.target.value)}>
            <option value="vanilla">Vanilla</option>
            <option value="paper">Paper</option>
            <option value="forge">Forge</option>
            <option value="fabric">Fabric</option>
          </select>
        </div>

        <div className="campo">
          <label>Versión del juego</label>
          <select className="entrada" value={version} onChange={(e) => setVersion(e.target.value)}>
            <option>1.20.4</option>
            <option>1.20.1</option>
            <option>1.19.4</option>
            <option>1.18.2</option>
          </select>
        </div>

        <div className="campo">
          <label>RAM: {ram} GB</label>
          <input type="range" min="2" max="32" value={ram} onChange={(e) => setRam(Number(e.target.value))} />
        </div>

        <div className="campo">
          <label>Disco: {disco} GB</label>
          <input type="range" min="10" max="200" step="10" value={disco} onChange={(e) => setDisco(Number(e.target.value))} />
        </div>

        <p className="crear-total">Total mensual: ${precio}</p>

        {error && <p className="mensaje-error">{error}</p>}

        <button className="btn btn-primary btn-block">Continuar al pago</button>
      </form>
      )}
    </PanelLayout>
  );
}
