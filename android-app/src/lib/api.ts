import axios from "axios";
import { MMKV } from "react-native-mmkv";

const storage = new MMKV({ id: "hoxbox-auth" });

export const api = axios.create({
  baseURL: process.env["API_BASE_URL"] ?? "http://10.0.2.2:4000/v1",
  timeout: 15_000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = storage.getString("token");
  if (token) config.headers["Authorization"] = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (err) => {
    if (err.response?.status === 401) {
      storage.delete("token");
      storage.delete("user");
    }
    return Promise.reject(err as Error);
  }
);
