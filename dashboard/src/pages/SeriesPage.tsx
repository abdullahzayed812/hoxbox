import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Plus, Eye, Heart, MoreVertical } from "lucide-react";
import { WorldBadge } from "../components/WorldBadge";
import { Skeleton } from "../components/Skeleton";
import { api } from "../lib/api";
import { formatNumber } from "../lib/utils";

export function SeriesPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["series"],
    queryFn:  () => api.get("/series").then(r => r.data.data ?? []),
  });

  return (
    <div className="space-y-6">
      <div className="card glass-panel border-white/10 p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-white/50 uppercase tracking-[0.28em]">Series</p>
          <h2 className="text-3xl font-black text-white mt-3">Manage all drama series</h2>
        </div>
        <button className="btn-primary flex items-center gap-2 text-sm px-5 py-3 rounded-2xl">
          <Plus size={14} /> New Series
        </button>
      </div>

      {isLoading ? <Skeleton className="h-64 w-full rounded-3xl" /> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {(data ?? []).map((s: any, i: number) => (
            <motion.div key={s.id ?? i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="card glass-panel overflow-hidden hover:shadow-[0_20px_90px_rgba(0,0,0,0.3)] transition-all duration-300 group cursor-pointer">
              <div className="h-36 bg-gradient-to-br from-accent/15 via-transparent to-bg-elevated flex items-center justify-center text-4xl relative overflow-hidden">
                💕
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button className="btn-primary text-xs px-3 py-1.5">Edit</button>
                  <button className="btn-secondary text-xs px-3 py-1.5">View</button>
                </div>
              </div>
              <div className="p-3">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="text-white font-bold text-sm leading-tight line-clamp-1">{s.title ?? "Untitled"}</h4>
                  <button className="text-white/30 hover:text-white transition-colors flex-shrink-0"><MoreVertical size={12} /></button>
                </div>
                <WorldBadge world={s.world ?? "classic"} />
                <div className="flex gap-3 mt-2.5">
                  <span className="flex items-center gap-1 text-white/40 text-xs"><Eye size={10} />{formatNumber(s.views ?? 0)}</span>
                  <span className="flex items-center gap-1 text-white/40 text-xs"><Heart size={10} />{formatNumber(s.likes ?? 0)}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
