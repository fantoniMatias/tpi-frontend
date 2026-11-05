// Dirección del backend
export const API_URL = "http://localhost:3000/api";

// Header con el token, para las rutas protegidas
export const conToken = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
});
