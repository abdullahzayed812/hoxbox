import { motion } from "framer-motion";

export function EpisodesPage() {
  return (
    <div className="space-y-6">
      <div className="card glass-panel border-white/10 p-8">
        <p className="text-sm font-bold text-white/50 uppercase tracking-[0.28em]">Episodes</p>
        <h2 className="text-4xl font-black text-white mt-3">Manage the episode library</h2>
        <p className="text-white/60 mt-4 max-w-2xl text-sm leading-7">Pick a series to preview episode details, release status, and production notes in a polished cinematic admin view.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card glass-panel border-white/10 p-6">
          <h3 className="text-sm font-bold text-white mb-3">Series selector</h3>
          <p className="text-white/50 text-sm leading-6">Choose a series from the sidebar to load its episode list instantly, with quick access to editing, scheduling, and publishing state.</p>
        </div>
        <div className="card glass-panel border-white/10 p-6">
          <h3 className="text-sm font-bold text-white mb-3">Episode controls</h3>
          <p className="text-white/50 text-sm leading-6">Edit episode metadata, adjust release windows, and preview how each episode appears in the cinematic world experience.</p>
        </div>
      </div>
    </div>
  );
}
