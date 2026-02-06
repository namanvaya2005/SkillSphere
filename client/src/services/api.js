
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

/* AUTH */
export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);

/* SKILLS */
export const getSkills = () => API.get("/skills");

/* PROVIDERS */
export const getProviders = (params) =>
  API.get("/providers/filter", { params });

export const createProvider = (data) =>
  API.post("/providers", data);

export default API;
