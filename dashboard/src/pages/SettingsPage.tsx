import { useState } from "react";
import { motion } from "framer-motion";

export function SettingsPage() {
  const [settings, setSettings] = useState({
    dailyRewardEnabled:  true,
    adsEnabled:          true,
    maintenanceMode:     false,
    coinRewardPerEpisode:100,
    coinRewardPerAd:     100,
    maxDailyAds:         10,
    featuredWorld:       "classic",
  });

  const toggle = (key: keyof typeof settings) =>
    setSettings(s => ({ ...s, [key]: !s[key as keyof typeof s] }));

  const Toggle = ({ val, onToggle }: { val: boolean; onToggle: () => void }) => (
    <button onClick={onToggle}
      className={`w-11 h-6 rounded-full transition-all duration-300 relative ${val ? "bg-accent" : "bg-white/10"}`}>
      <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ${val ? "left-6" : "left-1"}`} />
    </button>
  );

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="card glass-panel border-white/10 p-8">
        <p className="text-sm font-bold text-white/50 uppercase tracking-[0.28em]">Settings</p>
        <h2 className="text-4xl font-black text-white mt-3">Platform configuration</h2>
        <p className="text-white/60 mt-4 max-w-2xl text-sm leading-7">Tune HoxBox economics, maintenance state, and featured world behavior from one cinematic control center.</p>
      </div>

      {[
        {
          title: "Economy",
          items: [
            { key: "dailyRewardEnabled",  label: "Daily Rewards",        type: "toggle" as const },
            { key: "adsEnabled",          label: "Ad Unlocks",           type: "toggle" as const },
            { key: "coinRewardPerEpisode",label: "Coins per Episode",    type: "number" as const, unit: "¢" },
            { key: "coinRewardPerAd",     label: "Coins per Ad",         type: "number" as const, unit: "¢" },
            { key: "maxDailyAds",         label: "Max Daily Ads",        type: "number" as const, unit: "" },
          ],
        },
        {
          title: "Platform",
          items: [
            { key: "maintenanceMode", label: "Maintenance Mode", type: "toggle" as const },
            { key: "featuredWorld",   label: "Featured World",   type: "select" as const },
          ],
        },
      ].map((sec, si) => (
        <motion.div key={si} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: si * 0.1 }} className="card glass-panel border-white/10 p-6 space-y-5">
          <h3 className="text-sm font-bold text-white uppercase tracking-[0.28em]">{sec.title}</h3>
          {sec.items.map(item => (
            <div key={item.key} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-4 border-b border-white/10 last:border-0">
              <span className="text-white/70 text-sm">{item.label}</span>
              {item.type === "toggle" && (
                <Toggle val={settings[item.key as keyof typeof settings] as boolean}
                  onToggle={() => toggle(item.key as keyof typeof settings)} />
              )}
              {item.type === "number" && (
                <div className="flex items-center gap-2">
                  <input type="number" value={settings[item.key as keyof typeof settings] as number}
                    onChange={e => setSettings(s => ({ ...s, [item.key]: +e.target.value }))}
                    className="input w-28 h-10 text-right text-sm" />
                  {item.unit && <span className="text-white/40 text-xs">{item.unit}</span>}
                </div>
              )}
              {item.type === "select" && (
                <select value={settings.featuredWorld}
                  onChange={e => setSettings(s => ({ ...s, featuredWorld: e.target.value }))}
                  className="input h-10 w-auto text-sm">
                  {["classic","boy","girl","femboy"].map(w => <option key={w} value={w}>{w}</option>)}
                </select>
              )}
            </div>
          ))}
        </motion.div>
      ))}

      <motion.button whileTap={{ scale: 0.97 }} className="btn-primary px-8 py-3">
        Save Settings
      </motion.button>
    </div>
  );
}
