export default function Dashboard({ setCurrentPage }) {
  return (
    <div>
      <h1>Panel de control de NexusHost</h1>

      <button onClick={() => setCurrentPage("home")}>
        Volver al inicio
      </button>
    </div>
  );
}
