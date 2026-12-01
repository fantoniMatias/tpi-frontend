import { useState } from "react";

const metodos = [
  { valor: "tarjeta", texto: "Tarjeta de crédito o débito" },
  { valor: "mercadopago", texto: "Mercado Pago" },
  { valor: "transferencia", texto: "Transferencia bancaria" }
];

// Paso de pago simulado: muestra el resumen y deja elegir cómo pagar
export default function Pago({ nombre, detalle, total, onConfirmar, onVolver }) {
  const [metodo, setMetodo] = useState("tarjeta");

  return (
    <div className="tarjeta crear">
      <h3>Resumen de la compra</h3>
      <p>Servidor: <b>{nombre}</b></p>
      <p>{detalle}</p>
      <p className="crear-total">Total mensual: ${total}</p>

      <h3>Método de pago</h3>
      {metodos.map((m) => (
        <label className={metodo === m.valor ? "pago-opcion activa" : "pago-opcion"} key={m.valor}>
          <input type="radio" checked={metodo === m.valor} onChange={() => setMetodo(m.valor)} />
          {m.texto}
        </label>
      ))}

      <button className="btn btn-primary btn-block" onClick={() => onConfirmar(metodo)}>Confirmar compra</button>
      <button className="btn btn-secondary btn-block" onClick={onVolver}>Volver</button>
      <p className="texto-suave">Es una compra simulada: no se cobra nada.</p>
    </div>
  );
}
