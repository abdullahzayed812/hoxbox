import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { api } from "../lib/api";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
} from "recharts";

export function AnalyticsPage() {
  const { data: contentStats } = useQuery({
    queryKey: ["analytics","content"],
    queryFn:  () => api.get("/analytics/content").then(r => r.data.data ?? []),
  });

  const { data: userStats } = useQuery({
    queryKey: ["analytics","users"],
    queryFn:  () => api.get("/analytics/users").then(r => r.data.data ?? []),
  });

  const COLORS: Record<string, string> = {
    classic: "#E50914", boy: "#00BFFF", girl: "#FFD700", femboy: "#FF69B4",
  };

  return (
    <div className="space-y-6">
      <div className="card glass-panel border-white/10 p-6">
        <p className="text-sm font-bold text-white/50 uppercase tracking-[0.28em]">Analytics</p>
        <h2 className="text-3xl lg:text-4xl font-black text-white mt-3">Platform-wide metrics and insights</h2>
        <p className="text-white/60 mt-4 max-w-2xl text-sm leading-7">Live analytics for every world, with crisp charts and data summaries tuned for cinematic urgency.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card glass-panel border-white/10 p-6">
          <h3 className="text-sm font-bold text-white mb-4">Content by World</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={contentStats ?? []}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="world" tick={{ fill: "#ffffff50", fontSize: 11 }} />
              <YAxis tick={{ fill: "#ffffff50", fontSize: 11 }} />
              <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }} />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {(contentStats ?? []).map((entry: any, i: number) => (
                  <rect key={i} fill={COLORS[entry.world] ?? "#E50914"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="card glass-panel border-white/10 p-6">
          <h3 className="text-sm font-bold text-white mb-4">Users by World</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={userStats ?? []}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="world" tick={{ fill: "#ffffff50", fontSize: 11 }} />
              <YAxis tick={{ fill: "#ffffff50", fontSize: 11 }} />
              <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }} />
              <Bar dataKey="count" fill="#00BFFF" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
}
