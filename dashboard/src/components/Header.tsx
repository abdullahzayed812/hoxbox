import { Bell, User, Menu } from "lucide-react";
import { useAuthStore } from "../stores/authStore";

interface Props { onMenuClick: () => void; }

export function Header({ onMenuClick }: Props) {
  const { user, logout } = useAuthStore();
  return (
    <header className="h-16 flex items-center justify-between px-6 bg-bg-surface/95 backdrop-blur-xl border-b border-white/10 flex-shrink-0 shadow-[0_20px_80px_rgba(0,0,0,0.24)]">
      <div className="flex items-center gap-4">
        <button onClick={onMenuClick} className="text-white/60 hover:text-white transition-colors p-2 rounded-lg bg-white/5 hover:bg-accent/10">
          <Menu size={20} />
        </button>
        <div>
          <h1 className="text-white font-black text-sm tracking-[0.14em]">HOXBOX Admin</h1>
          <p className="text-white/40 text-[11px] uppercase tracking-[0.24em]">Management Dashboard</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="relative text-white/60 hover:text-white transition-colors p-2 rounded-lg bg-white/5 hover:bg-accent/10">
          <Bell size={18} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full shadow-[0_0_16px_rgba(229,9,20,0.3)]" />
        </button>
        <div className="flex items-center gap-3 pl-3 border-l border-white/10">
          <div className="w-9 h-9 rounded-full bg-accent/15 border border-accent/35 flex items-center justify-center text-accent shadow-[0_0_20px_rgba(229,9,20,0.12)]">
            <User size={14} />
          </div>
          <div className="hidden sm:block">
            <p className="text-white text-xs font-semibold">{user?.username}</p>
            <p className="text-white/30 text-[11px] capitalize">{user?.role}</p>
          </div>
          <button onClick={logout} className="text-white/50 hover:text-white text-xs ml-2 transition-colors px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10">
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
