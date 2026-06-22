import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Users, Film, Play, BarChart3,
  Settings, Coins, ChevronLeft, ChevronRight,
} from "lucide-react";

const nav = [
  { to: "/",          icon: LayoutDashboard, label: "Overview"  },
  { to: "/users",     icon: Users,           label: "Users"     },
  { to: "/series",    icon: Film,            label: "Series"    },
  { to: "/episodes",  icon: Play,            label: "Episodes"  },
  { to: "/analytics", icon: BarChart3,       label: "Analytics" },
  { to: "/coins",     icon: Coins,           label: "Coins"     },
  { to: "/settings",  icon: Settings,        label: "Settings"  },
];

interface Props { open: boolean; onToggle: () => void; }

export function Sidebar({ open, onToggle }: Props) {
  return (
    <aside className={`fixed top-0 left-0 h-full bg-bg-surface/95 border-r border-white/10 z-40
                       flex flex-col transition-all duration-300 ${open ? "w-64" : "w-16"}`}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10 overflow-hidden bg-black/20 backdrop-blur-xl">
        <div className="w-10 h-10 rounded-2xl bg-accent flex items-center justify-center flex-shrink-0 text-white font-black text-sm shadow-[0_0_20px_rgba(229,9,20,0.25)]">
          H
        </div>
        <AnimatePresence>
          {open && (
            <motion.span initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
              className="font-black text-white tracking-widest text-sm whitespace-nowrap">
              HOXBOX
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1">
        {nav.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end={to === "/"}>
            {({ isActive }) => (
              <motion.div whileTap={{ scale: 0.96 }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-2xl transition-all duration-200 cursor-pointer
                  ${isActive ? "bg-accent/20 text-white border border-accent/30 shadow-[0_10px_40px_rgba(229,9,20,0.15)]" : "text-white/50 hover:bg-white/5 hover:text-white"}`}>
                <Icon size={18} className="flex-shrink-0" />
                <AnimatePresence>
                  {open && (
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="text-sm font-semibold whitespace-nowrap">
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Toggle */}
      <button onClick={onToggle}
        className="flex items-center justify-center p-4 border-t border-border text-white/40 hover:text-white transition-colors">
        {open ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
      </button>
    </aside>
  );
}
