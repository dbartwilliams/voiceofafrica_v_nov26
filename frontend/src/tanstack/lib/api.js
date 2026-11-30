import axios from "axios";

const isDev = import.meta.env.DEV;

const api = axios.create({
  baseURL: 
    isDev 
      ? "http://localhost:7700/api" 
      : "https://voiceofafrica.co.uk/api",
  withCredentials: true,
});

export default api;