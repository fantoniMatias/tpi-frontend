export default function TablaUsuarios({ usuarios, onCambiarRol, onEliminar }) {
  return (
    <section className="tarjeta">
      <div className="admin-tabla-cabecera">
        <h3>Usuarios</h3>
      </div>

      <div className="admin-tabla-scroll">
        <table className="admin-tabla">
          <thead>
            <tr>
              <th>Usuario</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((persona) => (
              <tr key={persona.id_usuario}>
                <td>{persona.username}</td>
                <td>{persona.email}</td>
                <td>
                  <select
                    className="entrada admin-rol"
                    value={persona.rol}
                    onChange={(e) => onCambiarRol(persona.id_usuario, e.target.value)}
                  >
                    <option value="cliente">Cliente</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td>
                  <button className="btn btn-danger" onClick={() => onEliminar(persona.id_usuario)}>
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
