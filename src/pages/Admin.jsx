import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL, conToken } from "../config";
import PanelLayout from "../components/PanelLayout";
import TarjetaMetrica from "../components/TarjetaMetrica";
import TablaServidores from "../components/TablaServidores";
import TablaUsuarios from "../components/TablaUsuarios";
import "../styles/admin.css";

export default function Admin({ usuario, onLogout }) {
  const [servidores, setServidores] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [recarga, setRecarga] = useState(0); // al cambiar, se vuelven a pedir los datos

  useEffect(() => {
    axios.get(`${API_URL}/servidores`, conToken()).then((r) => setServidores(r.data));
    axios.get(`${API_URL}/usuarios`, conToken()).then((r) => setUsuarios(r.data));
  }, [recarga]);

  const recargar = () => setRecarga(recarga + 1);

  const eliminarServidor = (id) => {
    axios.delete(`${API_URL}/servidores/${id}`, conToken()).then(recargar);
  };

  const cambiarRol = (id, rol) => {
    axios.put(`${API_URL}/usuarios/${id}`, { rol }, conToken()).then(recargar);
  };

  const eliminarUsuario = (id) => {
    axios.delete(`${API_URL}/usuarios/${id}`, conToken()).then(recargar);
  };

  const encendidos = servidores.filter((s) => s.estado === "encendido");
  const ingresos = servidores.reduce((suma, s) => suma + Number(s.precio), 0);

  return (
    <PanelLayout
      titulo="Panel de administración"
      subtitulo="Vista general de la plataforma."
      usuario={usuario}
      onLogout={onLogout}
    >
      <section className="metricas">
        <TarjetaMetrica icono="dns" titulo="Servidores" valor={servidores.length} />
        <TarjetaMetrica icono="bolt" titulo="En línea" valor={encendidos.length} />
        <TarjetaMetrica icono="group" titulo="Usuarios" valor={usuarios.length} />
        <TarjetaMetrica icono="attach_money" titulo="Ingresos simulados" valor={`$${ingresos}`} />
      </section>

      <TablaServidores servidores={servidores} onEliminar={eliminarServidor} />
      <TablaUsuarios usuarios={usuarios} onCambiarRol={cambiarRol} onEliminar={eliminarUsuario} />
    </PanelLayout>
  );
}
