export default function StatsCard({ icon: Icon, label, value, color = "primary", trend }) {
  const colorMap = {
    primary: "from-primary-600/20 to-primary-500/10 text-primary-400 border-primary-600/20",
    accent: "from-accent-500/20 to-accent-400/10 text-accent-400 border-accent-500/20",
    green: "from-emerald-500/20 to-emerald-400/10 text-emerald-400 border-emerald-500/20",
    purple: "from-violet-500/20 to-violet-400/10 text-violet-400 border-violet-500/20",
  };

  return (
    <div className="stat-card animate-slide-up">
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br border flex items-center justify-center shrink-0 ${colorMap[color]}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[var(--text-muted)] text-xs font-medium uppercase tracking-wide">{label}</p>
        <p className="text-[var(--text-primary)] text-2xl font-bold mt-0.5">{value ?? "—"}</p>
        {trend && <p className="text-emerald-400 text-xs mt-0.5">{trend}</p>}
      </div>
    </div>
  );
}
