import Icon from "./Icon";
import "../styles/tarjeta-metrica.css";

// Tarjeta con un número importante. La usan Dashboard y Admin.
export default function TarjetaMetrica({ icono, titulo, valor }) {
  return (
    <div className="tarjeta tarjeta-hover metrica">
      <Icon nombre={icono} />
      <p className="metrica-valor">{valor}</p>
      <p className="texto-suave">{titulo}</p>
    </div>
  );
}
