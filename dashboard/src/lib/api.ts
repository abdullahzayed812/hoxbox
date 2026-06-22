import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env["VITE_API_URL"] ?? "/api",
  timeout: 15_000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const stored = localStorage.getItem("hoxbox-auth");
  if (stored) {
    const { state } = JSON.parse(stored);
    if (state?.token) config.headers["Authorization"] = `Bearer ${state.token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("hoxbox-auth");
      window.location.href = "/login";
    }
    return Promise.reject(err as Error);
  },
);
