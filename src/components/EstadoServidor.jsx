export default function EstadoServidor({ estado }) {
  return estado === "encendido" ? (
    <span className="etiqueta etiqueta-activa">En línea</span>
  ) : (
    <span className="etiqueta etiqueta-apagada">Apagado</span>
  );
}
