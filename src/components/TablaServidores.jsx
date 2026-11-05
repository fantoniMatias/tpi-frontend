import { useState } from "react";
import { Link } from "react-router-dom";
import EstadoServidor from "./EstadoServidor";

export default function TablaServidores({ servidores, onEliminar }) {
  const [busqueda, setBusqueda] = useState("");

  const encontrados = servidores.filter((servidor) =>
    servidor.nombre_servidor.includes(busqueda) || servidor.propietario.includes(busqueda)
  );

  return (
    <section className="tarjeta">
      <div className="admin-tabla-cabecera">
        <h3>Servidores</h3>
        <input
          className="entrada admin-buscador"
          placeholder="Buscar servidor o usuario..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      <div className="admin-tabla-scroll">
        <table className="admin-tabla">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Propietario</th>
              <th>Plan</th>
              <th>Ubicación</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {encontrados.map((servidor) => (
              <tr key={servidor.id_servidor}>
                <td>
                  <Link className="admin-link" to={`/servidores/${servidor.id_servidor}`}>
                    {servidor.nombre_servidor}
                  </Link>
                </td>
                <td>{servidor.propietario}</td>
                <td>{servidor.plan}</td>
                <td>{servidor.ciudad}</td>
                <td><EstadoServidor estado={servidor.estado} /></td>
                <td>
                  <button className="btn btn-danger" onClick={() => onEliminar(servidor.id_servidor)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
