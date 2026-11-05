import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../config";
import PlanModal from "./PlanModal";
import "../styles/pricing.css";

// En el inicio recibe "destacados" y muestra solo esos planes. Si no, muestra todos
export default function Pricing({ onBuy, destacados }) {
  const navigate = useNavigate();
  const [planes, setPlanes] = useState([]);
  const [planAbierto, setPlanAbierto] = useState(null);

  useEffect(() => {
    axios.get(`${API_URL}/planes`).then((respuesta) => setPlanes(respuesta.data));
  }, []);

  const visibles = destacados
    ? planes.filter((plan) => destacados.includes(plan.nombre))
    : planes;

  return (
    <section className="pricing">
      <h2 className="pricing-title">Planes de servidores</h2>
      <p className="texto-suave">Elegí la potencia que necesita tu mundo.</p>

      <div className="pricing-lista">
        {visibles.map((plan) => (
          <div className="tarjeta plan-card" key={plan.id_plan}>
            <img className="plan-imagen" src={`/mobs/${plan.id_plan}.png`} alt={plan.nombre} />
            <h3>{plan.nombre}</h3>
            <p className="plan-descripcion texto-suave">{plan.descripcion}</p>
            <p className="plan-precio">
              ${Number(plan.precio)} <span className="texto-suave">/ mes</span>
            </p>
            <button className="btn btn-primary btn-block" onClick={() => setPlanAbierto(plan)}>
              Ver detalles
            </button>
          </div>
        ))}
      </div>

      {destacados && (
        <button className="btn btn-secondary pricing-ver-todos" onClick={() => navigate("/plans")}>
          Ver todos los planes
        </button>
      )}

      {planAbierto && (
        <PlanModal plan={planAbierto} onCerrar={() => setPlanAbierto(null)} onBuy={onBuy} />
      )}
    </section>
  );
}
