export default function Plans({ onBuy, setCurrentPage }) {
  return (
    <div>
      <button onClick={onBuy}>
        Contratar servidor
      </button>

      <button onClick={() => setCurrentPage("home")}>
        Volver al inicio
      </button>
    </div>
  );
}
