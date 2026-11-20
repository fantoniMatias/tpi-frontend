import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL, conToken } from "../config";
import PanelLayout from "../components/PanelLayout";
import "../styles/admin-planes.css";

// Formulario vacío: se usa al crear un plan nuevo y al cancelar una edición
const VACIO = {
  nombre: "",
  descripcion: "",
  imagen: "",
  precio: "",
  ram_gb: "",
  cpu_cores: "",
  almacenamiento_gb: "",
  max_jugadores: ""
};

export default function AdminPlanes({ usuario, onLogout }) {
  const [planes, setPlanes] = useState([]);
  const [formulario, setFormulario] = useState(VACIO);
  const [editandoId, setEditandoId] = useState(null); // null = creando uno nuevo
  const [mensaje, setMensaje] = useState("");
  const [recarga, setRecarga] = useState(0); // al cambiar, se vuelven a pedir los planes

  useEffect(() => {
    axios.get(`${API_URL}/planes`).then((respuesta) => setPlanes(respuesta.data));
  }, [recarga]);

  // Un solo manejador para todos los campos: usa el "name" del input para saber cuál cambiar
  const cambiar = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  };

  const editar = (plan) => {
    setEditandoId(plan.id_plan);
    setFormulario(plan);
    setMensaje("");
  };

  const cancelar = () => {
    setEditandoId(null);
    setFormulario(VACIO);
  };

  const eliminar = async (plan) => {
    // confirm muestra una ventanita del navegador con Aceptar y Cancelar
    if (!window.confirm(`¿Eliminar el plan ${plan.nombre}?`)) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/planes/${plan.id_plan}`, conToken());
      setMensaje(`Plan ${plan.nombre} eliminado`);
      setRecarga(recarga + 1);
    } catch {
      // La base no deja borrar un plan que tiene servidores creados
      setMensaje(`No se puede eliminar ${plan.nombre}: hay servidores que lo usan.`);
    }
  };

  const guardar = async (e) => {
    e.preventDefault();

    try {
      if (editandoId) {
        await axios.put(`${API_URL}/planes/${editandoId}`, formulario, conToken());
        setMensaje("Plan actualizado");
      } else {
        await axios.post(`${API_URL}/planes`, formulario, conToken());
        setMensaje("Plan creado");
      }
      cancelar();
      setRecarga(recarga + 1);
    } catch {
      setMensaje("No se pudo guardar. Revisá que estén todos los campos.");
    }
  };

  return (
    <PanelLayout
      titulo="Gestionar planes"
      subtitulo="Agregá planes nuevos o editá los que ya existen."
      usuario={usuario}
      onLogout={onLogout}
    >
      <div className="admin-planes">
        <form className="tarjeta admin-planes-form" onSubmit={guardar}>
          <h3>{editandoId ? `Editando: ${formulario.nombre}` : "Nuevo plan"}</h3>

          <div className="campo">
            <label>Nombre</label>
            <input className="entrada" name="nombre" value={formulario.nombre} onChange={cambiar} />
          </div>

          <div className="campo">
            <label>Descripción</label>
            <input className="entrada" name="descripcion" value={formulario.descripcion} onChange={cambiar} />
          </div>

          <div className="campo">
            <label>Imagen (dirección)</label>
            <input
              className="entrada"
              name="imagen"
              placeholder="/mobs/1.png o https://..."
              value={formulario.imagen}
              onChange={cambiar}
            />
          </div>

          {/* Vista previa de la imagen mientras se escribe la dirección */}
          {formulario.imagen && <img className="plan-imagen" src={formulario.imagen} alt="Vista previa" />}

          <div className="admin-planes-numeros">
            <div className="campo">
              <label>Precio por mes</label>
              <input className="entrada" type="number" name="precio" value={formulario.precio} onChange={cambiar} />
            </div>
            <div className="campo">
              <label>RAM (GB)</label>
              <input className="entrada" type="number" name="ram_gb" value={formulario.ram_gb} onChange={cambiar} />
            </div>
            <div className="campo">
              <label>CPU (núcleos)</label>
              <input className="entrada" type="number" name="cpu_cores" value={formulario.cpu_cores} onChange={cambiar} />
            </div>
            <div className="campo">
              <label>Disco (GB)</label>
              <input className="entrada" type="number" name="almacenamiento_gb" value={formulario.almacenamiento_gb} onChange={cambiar} />
            </div>
            <div className="campo">
              <label>Jugadores</label>
              <input className="entrada" type="number" name="max_jugadores" value={formulario.max_jugadores} onChange={cambiar} />
            </div>
          </div>

          {mensaje && <p className="texto-suave">{mensaje}</p>}

          <button className="btn btn-primary btn-block">
            {editandoId ? "Guardar cambios" : "Agregar plan"}
          </button>
          {editandoId && (
            <button type="button" className="btn btn-secondary btn-block admin-planes-cancelar" onClick={cancelar}>
              Cancelar
            </button>
          )}
        </form>

        <div className="admin-planes-lista">
          {planes.map((plan) => (
            <div className="tarjeta tarjeta-hover admin-plan" key={plan.id_plan}>
              <img className="plan-imagen" src={plan.imagen} alt={plan.nombre} />
              <div className="admin-plan-datos">
                <strong>{plan.nombre}</strong>
                <span className="texto-suave">
                  {plan.ram_gb} GB RAM · {plan.almacenamiento_gb} GB disco · {plan.max_jugadores} jugadores
                </span>
              </div>
              <strong className="admin-plan-precio">${Number(plan.precio)}</strong>
              <button className="btn btn-secondary" onClick={() => editar(plan)}>Editar</button>
              <button className="btn btn-danger" onClick={() => eliminar(plan)}>Eliminar</button>
            </div>
          ))}
        </div>
      </div>
    </PanelLayout>
  );
}
