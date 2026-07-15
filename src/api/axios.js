import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  // public API instance - does NOT send admin token automatically
});

export default api;