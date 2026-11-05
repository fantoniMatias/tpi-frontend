import Icon from "./Icon";
import "../styles/modal.css";

export default function PlanModal({ plan, onCerrar, onBuy }) {
  return (
    <div>
      {/* Al tocar el fondo oscuro se cierra la ventana */}
      <div className="modal-fondo" onClick={onCerrar}></div>

      <div className="modal">
        <div className="modal-cabecera">
          <img className="plan-imagen" src={`/mobs/${plan.id_plan}.png`} alt={plan.nombre} />
          <h2>{plan.nombre}</h2>
          <button className="modal-cerrar" onClick={onCerrar} title="Cerrar">
            <Icon nombre="close" />
          </button>
        </div>

        <p className="modal-precio">
          ${Number(plan.precio)} <span className="texto-suave">/ mes</span>
        </p>
        <p className="modal-recomendacion">{plan.recomendacion}</p>

        <ul className="modal-detalles">
          <li><Icon nombre="memory_alt" /> {plan.ram_gb} GB de RAM</li>
          <li><Icon nombre="memory" /> CPU: {plan.cpu_cores}</li>
          <li><Icon nombre="hard_drive" /> {plan.almacenamiento_gb} GB de disco</li>
          <li><Icon nombre="group" /> Hasta {plan.max_jugadores} jugadores</li>
        </ul>

        <button className="btn btn-primary btn-block" onClick={onBuy}>
          Contratar {plan.nombre}
        </button>
      </div>
    </div>
  );
}
