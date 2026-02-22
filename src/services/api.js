import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8082/user", // user-service backend base URL
  headers: {
    "Content-Type": "application/json"
  }
});

export default api;
