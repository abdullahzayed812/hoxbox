import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Search, Filter, MoreVertical } from "lucide-react";
import { WorldBadge } from "../components/WorldBadge";
import { Skeleton } from "../components/Skeleton";
import { api } from "../lib/api";
import { formatDate, formatCoins } from "../lib/utils";

export function UsersPage() {
  const [search, setSearch] = useState("");
  const [worldFilter, setWorldFilter] = useState("all");

  const { data, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn:  () => api.get("/users").then(r => r.data.data ?? []),
  });

  const users = (data ?? []).filter((u: any) =>
    (worldFilter === "all" || u.world === worldFilter) &&
    (u.username?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="card glass-panel border-white/10 p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-white/50 uppercase tracking-[0.28em]">Users</p>
          <h2 className="text-3xl font-black text-white mt-3">Manage platform users</h2>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch gap-3 w-full lg:w-auto">
          <div className="relative flex-1 min-w-[180px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..."
              className="input pl-9 text-sm h-11" />
          </div>
          <select value={worldFilter} onChange={e => setWorldFilter(e.target.value)}
            className="input h-11 text-sm w-full sm:w-auto">
            <option value="all">All worlds</option>
            <option value="classic">Classic</option>
            <option value="boy">Boy</option>
            <option value="girl">Girl</option>
            <option value="femboy">Femboy</option>
          </select>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..."
            className="input pl-9 text-sm h-10" />
        </div>
        <select value={worldFilter} onChange={e => setWorldFilter(e.target.value)}
          className="input h-10 text-sm w-auto">
          <option value="all">All worlds</option>
          <option value="classic">Classic</option>
          <option value="boy">Boy</option>
          <option value="girl">Girl</option>
          <option value="femboy">Femboy</option>
        </select>
      </div>

      {/* Table */}
      <div className="card glass-panel border-white/10 p-0 overflow-hidden">
        {isLoading ? (
          <div className="p-6"><Skeleton className="h-64 w-full" /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  {["User", "World", "Coins", "Level", "Status", "Joined", ""].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-bold text-white/30 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr><td colSpan={7} className="px-4 py-12 text-center text-white/30 text-sm">No users found</td></tr>
                ) : users.map((u: any, i: number) => (
                  <motion.tr key={u.id ?? i} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-b border-white/10 hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center text-xs font-bold text-accent">
                          {u.username?.[0]?.toUpperCase()}
                        </div>
                        <div>
                          <p className="text-white text-sm font-semibold">{u.username}</p>
                          <p className="text-white/30 text-xs">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3"><WorldBadge world={u.world} /></td>
                    <td className="px-4 py-3 text-white/70 text-sm">{formatCoins(u.coins ?? 0)}</td>
                    <td className="px-4 py-3 text-white/70 text-sm">Lv. {u.level ?? 1}</td>
                    <td className="px-4 py-3">
                      <span className={`badge ${u.status === "active" ? "bg-green-900/30 text-green-400 border-green-500/30" : "bg-red-900/30 text-red-400 border-red-500/30"}`}>
                        {u.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-white/40 text-xs">{u.createdAt ? formatDate(u.createdAt) : "—"}</td>
                    <td className="px-4 py-3">
                      <button className="text-white/30 hover:text-white transition-colors p-1"><MoreVertical size={14} /></button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
