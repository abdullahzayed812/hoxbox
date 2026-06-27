import { create } from "zustand";
import { MMKV } from "react-native-mmkv";

const storage = new MMKV({ id: "hoxbox-auth" });

interface AuthState {
  token:       string | null;
  refreshToken:string | null;
  user:        { id: string; email: string; username: string; world: string; role: string; coins: number } | null;
  world:       string;
  initialized: boolean;
  login:    (data: { accessToken: string; refreshToken: string; user: AuthState["user"] }) => void;
  logout:   () => void;
  init:     () => void;
  setWorld: (world: string) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: null, refreshToken: null, user: null, world: "classic", initialized: false,

  init: () => {
    const token = storage.getString("token");
    const user  = storage.getString("user");
    set({
      token,
      user: user ? JSON.parse(user) : null,
      world: user ? JSON.parse(user).world ?? "classic" : "classic",
      initialized: true,
    });
  },

  login: ({ accessToken, refreshToken, user }) => {
    storage.set("token", accessToken);
    storage.set("refreshToken", refreshToken);
    storage.set("user", JSON.stringify(user));
    set({ token: accessToken, refreshToken, user, world: user?.world ?? "classic" });
  },

  logout: () => {
    storage.delete("token"); storage.delete("refreshToken"); storage.delete("user");
    set({ token: null, refreshToken: null, user: null });
  },

  setWorld: (world: string) => {
    const raw = storage.getString("user");
    if (raw) {
      const parsed = JSON.parse(raw);
      parsed.world = world;
      storage.set("user", JSON.stringify(parsed));
    }
    const user = get().user;
    if (user) set({ world, user: { ...user, world } });
    else set({ world });
  },
}));
