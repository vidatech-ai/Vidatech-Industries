export function StatsStrip() {
  const STATS = [
    { value: "12+",  label: "Projects Built",    sub: "and counting" },
    { value: "18+",  label: "Technologies",       sub: "mastered" },
    { value: "8",    label: "Service Areas",      sub: "offered" },
    { value: "99.9%", label: "System Uptime",    sub: "guaranteed" },
  ];

  return (
    <section className="py-24 bg-[#05070A] border-y border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#00BFFF]/3 via-transparent to-violet-500/3 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat) => (
            <div key={stat.label} className="stat-card group">
              <p className="text-5xl font-bold accent-gradient mb-3">{stat.value}</p>
              <p className="text-white font-semibold mb-1">{stat.label}</p>
              <p className="mono text-xs text-[#8B96A5]">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
