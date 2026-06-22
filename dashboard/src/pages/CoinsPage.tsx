import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const txData = Array.from({ length: 30 }, (_, i) => ({
  day: `D${i+1}`,
  earned: Math.floor(Math.random() * 50000 + 10000), // From watching
  spent:  Math.floor(Math.random() * 20000 + 5000),  // In store only
}));

export function CoinsPage() {
  return (
    <div className="space-y-6">
      <div className="card glass-panel border-white/10 p-8">
        <p className="text-sm font-bold text-white/50 uppercase tracking-[0.28em]">Entertainment Coins</p>
        <h2 className="text-4xl font-black text-white mt-3">Free coins for fans and episodes</h2>
        <p className="text-white/60 mt-4 max-w-2xl text-sm leading-7">Track earned and spent entertainment coins across the platform in cinematic clarity — all free, all fun.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          { label: "Earned (Watching)", value: "12.4M", color: "#27AE60", desc: "From episodes" },
          { label: "Spent (Store)",      value: "8.1M",  color: "#E50914", desc: "Fun gifts only" },
          { label: "In Circulation",     value: "4.3M",  color: "#FFD700", desc: "Still free" },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }} className="card glass-panel p-6 border-white/10">
            <p className="label">{s.label}</p>
            <p className="text-3xl lg:text-4xl font-black" style={{ color: s.color }}>{s.value}</p>
            <p className="text-xs text-white/40 mt-2">{s.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="card glass-panel p-6 border-white/10">
        <h3 className="text-sm font-bold text-white mb-2">Coins Flow (30 days)</h3>
        <p className="text-xs text-white/55 mb-4">Entertainment coins earned by watching</p>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={txData}>
            <defs>
              <linearGradient id="ge" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#27AE60" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#27AE60" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gs" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#E50914" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#E50914" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="day" tick={{ fill: "#ffffff40", fontSize: 9 }} />
            <YAxis tick={{ fill: "#ffffff40", fontSize: 9 }} />
            <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }} />
            <Area type="monotone" dataKey="earned" stroke="#27AE60" fill="url(#ge)" strokeWidth={2} name="Earned" />
            <Area type="monotone" dataKey="spent"  stroke="#E50914" fill="url(#gs)" strokeWidth={2} name="Spent" />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="card glass-panel border-white/10 p-6">
        <h3 className="text-sm font-bold text-yellow-300 mb-3">🎮 Entertainment only</h3>
        <ul className="text-xs text-white/60 space-y-2">
          <li>✅ Coins are FREE from watching content</li>
          <li>✅ Coins are spent on fun gifts in store</li>
          <li>❌ NO WALLET • NO PAYMENT • NO RECHARGE</li>
          <li>🎉 100% FREE ENTERTAINMENT EXPERIENCE</li>
        </ul>
      </motion.div>
    </div>
  );
}
