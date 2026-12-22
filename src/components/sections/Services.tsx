import { SERVICES } from "@/lib/constants";
import Link from "next/link";

const ICONS: Record<string, string> = {
  Brain: "🤖", Code: "💻", Wifi: "📡", Globe: "🌐",
  Shield: "🛡️", BarChart: "📊", Wrench: "🔧", BookOpen: "📚",
};

const ACCENT: Record<string, string> = {
  Brain: "#00BFFF", Code: "#7B61FF", Wifi: "#00FFD0", Globe: "#00FF88",
  Shield: "#FF6B6B", BarChart: "#FFB347", Wrench: "#A0A0A0", BookOpen: "#8080FF",
};

export function Services() {
  return (
    <section className="py-28 bg-[#0B1017] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 glow-line" />
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <p className="label">What We Do</p>
          <div className="divider mx-auto mt-3 mb-5" />
          <h2 className="section-title mb-4">
            Modern Computer Science, <span className="accent-gradient">Delivered</span>
          </h2>
          <p className="text-[#8B96A5] text-base max-w-xl mx-auto leading-relaxed">
            Every skill and service is built around real-world application.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES.map((s) => (
            <div key={s.id} className="card p-6 group flex flex-col gap-4">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl"
                   style={{ background: (ACCENT[s.icon] ?? "#00BFFF") + "14" }}>
                {ICONS[s.icon] ?? "⚡"}
              </div>
              <div className="w-8 h-0.5 rounded-full group-hover:w-14 transition-all duration-300"
                   style={{ background: "linear-gradient(90deg," + (ACCENT[s.icon] ?? "#00BFFF") + ",transparent)" }} />
              <div>
                <h3 className="text-white font-semibold text-sm mb-1.5 group-hover:text-[#00BFFF] transition-colors">
                  {s.title}
                </h3>
                <p className="text-[#8B96A5] text-xs leading-relaxed">{s.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-12">
          <Link href="/solutions" className="btn-secondary">View All Solutions →</Link>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 glow-line" />
    </section>
  );
}
