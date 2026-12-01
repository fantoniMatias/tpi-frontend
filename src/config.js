export const API_URL = "http://localhost:3000/api";

export const conToken = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
});
