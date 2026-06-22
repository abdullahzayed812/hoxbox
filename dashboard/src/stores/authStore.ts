import { create } from "zustand";
import { persist } from "zustand/middleware";
import { api } from "../lib/api";

interface User {
  id: string; email: string; username: string; role: string; world: string;
}

interface AuthState {
  token:        string | null;
  refreshToken: string | null;
  user:         User | null;
  login:  (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null, refreshToken: null, user: null,
      login: async (email, password) => {
        const res = await api.post("/auth/login", { email, password });
        const { accessToken, refreshToken, user } = res.data.data;
        if (!["admin","moderator"].includes(user.role)) throw new Error("Access denied");
        api.defaults.headers.common["Authorization"] = `Bearer ${accessToken}`;
        set({ token: accessToken, refreshToken, user });
      },
      logout: () => {
        delete api.defaults.headers.common["Authorization"];
        set({ token: null, refreshToken: null, user: null });
      },
    }),
    { name: "hoxbox-auth", partialize: (s) => ({ token: s.token, refreshToken: s.refreshToken, user: s.user }) }
  )
);
