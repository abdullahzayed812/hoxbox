import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Users, Film, Play, TrendingUp, Coins, Activity } from "lucide-react";
import { StatCard } from "../components/StatCard";
import { api } from "../lib/api";
import { formatNumber } from "../lib/utils";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";

const worldData = [
  { world: "classic", value: 42, color: "#E50914" },
  { world: "boy",     value: 28, color: "#00BFFF" },
  { world: "girl",    value: 20, color: "#FFD700" },
  { world: "femboy",  value: 10, color: "#FF69B4" },
];

const activityData = Array.from({ length: 14 }, (_, i) => ({
  day:   `Day ${i + 1}`,
  users: Math.floor(Math.random() * 2000 + 500),
  coins: Math.floor(Math.random() * 50000 + 10000),
}));

export function OverviewPage() {
  const { data: stats } = useQuery({
    queryKey: ["analytics", "dashboard"],
    queryFn:  () => api.get("/analytics/dashboard").then(r => r.data.data),
  });

  const statCards = [
    { title: "Total Users",    value: formatNumber(stats?.totalUsers ?? 0),        change: 12,  icon: Users,    color: "#E50914" },
    { title: "Series",         value: formatNumber(stats?.totalSeries ?? 0),        change: 5,   icon: Film,     color: "#00BFFF" },
    { title: "Episodes",       value: formatNumber(stats?.totalEpisodes ?? 0),       change: 18,  icon: Play,     color: "#FFD700" },
    { title: "Transactions",   value: formatNumber(stats?.totalTransactions ?? 0),   change: 31,  icon: TrendingUp,color:"#FF69B4"},
  ];

  return (
    <div className="space-y-6">
      <div className="card glass-panel border-white/10 p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <p className="text-sm font-bold text-white/50 uppercase tracking-[0.28em]">Overview</p>
            <h2 className="text-4xl lg:text-5xl font-black text-white mt-3">Platform performance in cinematic detail</h2>
            <p className="text-white/60 mt-4 max-w-2xl text-sm leading-7">A premium dashboard view of activity, world distribution, and coin momentum across the HoxBox universe.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 xl:grid-cols-1">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
              <p className="text-[11px] text-white/40 uppercase tracking-[0.28em] mb-2">Active Worlds</p>
              <p className="text-3xl font-black text-white">4</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
              <p className="text-[11px] text-white/40 uppercase tracking-[0.28em] mb-2">Live Status</p>
              <p className="text-3xl font-black text-white">Stable</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {statCards.map((s, i) => (
          <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}>
            <StatCard {...s} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Activity chart */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="card glass-panel xl:col-span-2">
          <h3 className="text-sm font-bold text-white mb-4">14-Day Activity</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={activityData}>
              <defs>
                <linearGradient id="gu" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#E50914" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#E50914" stopOpacity={0}   />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="day" tick={{ fill: "#ffffff40", fontSize: 10 }} />
              <YAxis tick={{ fill: "#ffffff40", fontSize: 10 }} />
              <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }}
                labelStyle={{ color: "#fff" }} itemStyle={{ color: "#E50914" }} />
              <Area type="monotone" dataKey="users" stroke="#E50914" fill="url(#gu)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* World distribution pie */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          className="card glass-panel">
          <h3 className="text-sm font-bold text-white mb-4">World Distribution</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={worldData} dataKey="value" nameKey="world" cx="50%" cy="50%"
                innerRadius={40} outerRadius={70} paddingAngle={3}>
                {worldData.map(d => <Cell key={d.world} fill={d.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-2">
            {worldData.map(d => (
              <div key={d.world} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                <span className="text-white/50 text-xs capitalize">{d.world} {d.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Coins chart */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        className="card glass-panel">
        <h3 className="text-sm font-bold text-white mb-4">Coin Distribution (14 days)</h3>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={activityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="day" tick={{ fill: "#ffffff40", fontSize: 10 }} />
            <YAxis tick={{ fill: "#ffffff40", fontSize: 10 }} />
            <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }} />
            <Bar dataKey="coins" fill="#FFD700" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}
