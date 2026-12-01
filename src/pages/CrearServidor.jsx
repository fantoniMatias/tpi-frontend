import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL, conToken } from "../config";
import PanelLayout from "../components/PanelLayout";
import Pago from "../components/Pago";
import "../styles/crear-servidor.css";

export default function CrearServidor({ usuario, onLogout }) {
  const navigate = useNavigate();
  const [planes, setPlanes] = useState([]);
  const [ubicaciones, setUbicaciones] = useState([]);
  const [nombre, setNombre] = useState("");
  const [idPlan, setIdPlan] = useState("");
  const [idUbicacion, setIdUbicacion] = useState("");
  const [edicion, setEdicion] = useState("java");
  const [software, setSoftware] = useState("vanilla");
  const [version, setVersion] = useState("1.20.4");
  const [error, setError] = useState("");
  const [pagando, setPagando] = useState(false);

  useEffect(() => {
    axios.get(`${API_URL}/planes`).then((respuesta) => setPlanes(respuesta.data));
    axios.get(`${API_URL}/ubicaciones`).then((respuesta) => setUbicaciones(respuesta.data));
  }, []);

  const plan = planes.find((p) => p.id_plan === Number(idPlan));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (nombre === "" || idPlan === "" || idUbicacion === "") {
      setError("Completá el nombre, el plan y la ubicación");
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
        id_plan: idPlan,
        edicion,
        tipo_software: software,
        version,
        id_ubicacion: idUbicacion,
        metodo_pago: metodo,
        monto: Number(plan.precio)
      },
      conToken()
    );

    navigate(`/servidores/${respuesta.data.id_servidor}`);
  };

  return (
    <PanelLayout
      titulo="Crear nuevo servidor"
      subtitulo="Elegí la configuración de tu servidor simulado."
      usuario={usuario}
      onLogout={onLogout}
    >
      {pagando ? (
        <Pago
          nombre={nombre}
          detalle={`Plan ${plan.nombre} - ${plan.ram_gb} GB de RAM`}
          total={Number(plan.precio)}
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
          <label>Plan</label>
          <select className="entrada" value={idPlan} onChange={(e) => setIdPlan(e.target.value)}>
            <option value="">Elegí un plan</option>
            {planes.map((p) => (
              <option value={p.id_plan} key={p.id_plan}>
                {p.nombre} - {p.ram_gb} GB - ${Number(p.precio)} / mes
              </option>
            ))}
          </select>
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

        <p className="crear-total">Total mensual: ${plan ? Number(plan.precio) : 0}</p>

        {error && <p className="mensaje-error">{error}</p>}

        <button className="btn btn-primary btn-block">Continuar al pago</button>

        <button type="button" className="btn btn-secondary btn-block" onClick={() => navigate("/servidor-personalizado")}>
          ¿Ningún plan te sirve? Armá uno personalizado
        </button>
      </form>
      )}
    </PanelLayout>
  );
}
