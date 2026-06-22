import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface Props {
  title:  string;
  value:  string | number;
  change?: number;
  icon:   LucideIcon;
  color?: string;
}

export function StatCard({ title, value, change, icon: Icon, color = "#E50914" }: Props) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className="stat-card glass-panel">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <p className="text-white/40 text-xs font-bold uppercase tracking-[0.24em] mb-2">{title}</p>
          <p className="text-4xl font-black text-white">{value}</p>
        </div>
        <div className="w-12 h-12 rounded-3xl flex items-center justify-center"
          style={{ background: `${color}18`, border: `1px solid ${color}33`, boxShadow: `0 15px 40px ${color}20` }}>
          <Icon size={20} style={{ color }} />
        </div>
      </div>
      {change !== undefined && (
        <div className={`flex items-center gap-1 text-xs font-semibold ${change >= 0 ? "text-green-400" : "text-red-400"}`}>
          <span>{change >= 0 ? "↑" : "↓"}</span>
          <span>{Math.abs(change)}% vs last month</span>
        </div>
      )}
    </motion.div>
  );
}
