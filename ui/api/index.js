import axios from "axios";

const port = import.meta.env.SERVER_PORT || 3000;

const api = axios.create({
  baseURL: `http://localhost:${port}`,
});

api.interceptors.request.use(request => {
  console.log("=== Petición Axios ===");
  console.log(`${request.method?.toUpperCase()} ${request.baseURL}${request.url}`);
  if (request.params) console.log("Parámetros:", request.params);
  if (request.data) console.log("Body:", request.data);
  console.log("======================");
  return request;
});

export default api;