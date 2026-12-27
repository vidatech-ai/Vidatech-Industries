import Link from "next/link";

/* ---------- inline icons ---------- */
function IconLock() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function IconCpu() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2" />
    </svg>
  );
}

function IconServer() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <rect x="2" y="3" width="20" height="8" rx="2" />
      <rect x="2" y="13" width="20" height="8" rx="2" />
      <path d="M6 7h.01M6 17h.01" />
    </svg>
  );
}

function IconCode() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16" />
    </svg>
  );
}

function IconShield() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function IconSparkle({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
    </svg>
  );
}

function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 shrink-0 text-[#00e6a0] mt-0.5">
      <circle cx="12" cy="12" r="10" />
      <path d="m8 12 3 3 5-6" />
    </svg>
  );
}

function IconTerminal() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#00d9ff]">
      <path d="m4 17 6-6-6-6M12 19h8" />
    </svg>
  );
}

const metrics = [
  { value: "100%", label: "Core Security", desc: "Encrypted & Isolated" },
  { value: "99.9%", label: "Network Uptime", desc: "Autonomous Watchdog" },
  { value: "Modular", label: "Architecture", desc: "Next.js & TypeScript" },
  { value: "24/7", label: "Global Reach", desc: "Active Operations" },
];

const capabilities = [
  {
    icon: <IconServer />,
    title: "Autonomous Cloud Infrastructure",
    desc: "Real-time router diagnostics, automated watchdog daemons and zero-downtime server deployments.",
    badge: "Cloud & Network",
  },
  {
    icon: <IconCode />,
    title: "Full-Stack Software Engineering",
    desc: "Custom web apps, school management systems and high-speed POS applications built with React and Node.",
    badge: "Development",
  },
  {
    icon: <IconShield />,
    title: "Impenetrable Security Systems",
    desc: "Strict Role-Based Access Control, secure credential vaulting and isolated multi-tenant data storage.",
    badge: "Enterprise Security",
  },
];

const checks = [
  "Advanced Multi-Tenant Architecture & RBAC",
  "Automated Network Watchdog & Keepalive Daemons",
  "Instant AJAX UI Responses & Real-Time Sync",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#020617] text-white selection:bg-[#00d9ff]/30 selection:text-[#00d9ff] antialiased overflow-x-hidden">

      {/* ---------- HERO ---------- */}
      <section className="relative min-h-[88vh] flex items-center justify-center text-center px-5 pt-20 pb-16 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 brightness-75 contrast-125"
            style={{ backgroundImage: "url('/nexus-bg.png')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/75 to-[#020617]/45" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(2,6,23,0.85)_80%)]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#00d9ff]/10 border border-[#00d9ff]/30 backdrop-blur-md mb-7 shadow-[0_0_25px_rgba(0,217,255,0.2)]">
            <span className="w-2 h-2 rounded-full bg-[#00d9ff] shadow-[0_0_10px_#00d9ff] animate-pulse" />
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#00d9ff]">
              Vidatech Global Network Nexus &bull; Active
            </span>
          </div>

          <h1 className="text-[2.4rem] sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6">
            ENGINEERING THE
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#00d9ff] via-[#3b82f6] to-[#00e6a0] drop-shadow-[0_0_35px_rgba(0,217,255,0.35)]">
              DIGITAL FUTURE
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-xl font-light text-slate-300 leading-relaxed mb-10">
            Welcome to <strong className="text-white font-semibold">Vidatech Industries</strong>. We build impenetrable
            software infrastructure, enterprise-grade cloud systems and elite autonomous digital solutions
            for Kenya and the world.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-14">
            <Link
              href="/vault"
              className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#00d9ff] to-[#0088ff] text-[#020617] font-bold text-[15px] shadow-[0_0_30px_rgba(0,217,255,0.4)] hover:shadow-[0_0_46px_rgba(0,217,255,0.7)] hover:-translate-y-0.5 transition-all duration-300"
            >
              <IconLock />
              <span>Enter Secure Vault</span>
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-slate-900/80 border border-slate-700/80 backdrop-blur-xl hover:border-[#00d9ff]/55 hover:-translate-y-0.5 text-white font-semibold text-[15px] transition-all duration-300"
            >
              <span className="text-[#00d9ff]"><IconCpu /></span>
              <span>Explore Architecture</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 max-w-4xl mx-auto text-left">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="p-4 rounded-2xl bg-[#020617]/60 border border-slate-800/90 backdrop-blur-xl hover:border-[#00d9ff]/40 hover:-translate-y-0.5 transition-all"
              >
                <div className="text-2xl sm:text-3xl font-black text-[#00d9ff] leading-tight">{m.value}</div>
                <div className="text-[13px] font-bold text-white mt-1">{m.label}</div>
                <div className="text-[11.5px] text-slate-400">{m.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CAPABILITIES ---------- */}
      <section
        id="software-solutions"
        className="py-24 px-5 bg-gradient-to-b from-[#020617] via-[#080e1a] to-[#020617] scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#00d9ff] mb-3">Next-Gen Ecosystem</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              POWERED BY ELITE TECHNOLOGY
            </h2>
            <p className="text-slate-400 text-[15px]">
              Engineered from the ground up for absolute performance, multi-tenancy and unbreakable reliability.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {capabilities.map((c) => (
              <article
                key={c.title}
                className="group relative p-7 rounded-3xl bg-slate-900/50 border border-slate-800 backdrop-blur-xl overflow-hidden hover:border-[#00d9ff]/50 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="absolute -top-14 -right-14 w-40 h-40 rounded-full bg-[#00d9ff]/5 blur-3xl group-hover:bg-[#00d9ff]/10 transition-all pointer-events-none" />

                <div className="relative flex items-center justify-between gap-3 mb-6">
                  <div className="w-14 h-14 rounded-2xl grid place-items-center bg-[#00d9ff]/10 border border-[#00d9ff]/30 text-[#00d9ff] group-hover:scale-110 transition-transform">
                    {c.icon}
                  </div>
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-slate-800 text-slate-300 border border-slate-700 whitespace-nowrap">
                    {c.badge}
                  </span>
                </div>

                <h3 className="relative text-xl font-bold mb-2.5 group-hover:text-[#00d9ff] transition-colors">
                  {c.title}
                </h3>
                <p className="relative text-sm text-slate-400 leading-relaxed mb-5">{c.desc}</p>

                <Link
                  href="/services"
                  className="relative inline-flex items-center gap-2 text-[13px] font-bold text-[#00d9ff] transition-all"
                >
                  <span>Learn more</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PRECISION / TERMINAL ---------- */}
      <section id="key-services" className="py-24 px-5 scroll-mt-24">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center">

          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#00e6a0]/10 border border-[#00e6a0]/30 text-[#00e6a0] text-[11px] font-bold tracking-[0.12em] uppercase mb-4">
              <IconSparkle />
              Production Ready
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-5">
              Built for Absolute Precision and Zero Failures.
            </h2>

            <p className="text-[15.5px] text-slate-300 leading-relaxed mb-7">
              Vidatech Industries delivers robust enterprise solutions designed to streamline operations
              across institutions, networks and commercial ventures with lightning-fast response times.
            </p>

            <ul className="grid gap-4">
              {checks.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] font-medium text-slate-200">
                  <IconCheck />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative p-7 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-2xl shadow-2xl overflow-hidden">
            <div className="absolute -top-24 -right-24 w-60 h-60 rounded-full bg-[#00d9ff]/10 blur-3xl pointer-events-none" />

            <div className="relative flex items-center justify-between gap-3 pb-5 mb-5 border-b border-slate-800">
              <div className="flex items-center gap-3 font-mono text-[13px] font-bold">
                <IconTerminal />
                <span>vidatech-core-system</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-[#00e6a0]">
                <span className="w-2 h-2 rounded-full bg-[#00e6a0] animate-pulse" />
                ONLINE
              </div>
            </div>

            <div className="relative grid gap-3 font-mono text-[12.5px] leading-relaxed text-slate-300 bg-[#020617] border border-slate-800/80 rounded-2xl p-5">
              <div className="text-[#00d9ff]">&gt; Initializing Vidatech Nexus Cluster...</div>
              <div>[OK] Secure Auth &amp; RBAC modules loaded.</div>
              <div>[OK] Router Watchdog daemon active.</div>
              <div>[OK] Database synchronization connected.</div>
              <div className="text-[#00e6a0]">&gt; System ready for enterprise deployment.</div>
            </div>

            <div className="relative flex items-center justify-between gap-3 mt-5 text-[12px] text-slate-400">
              <span>Maintained by Vidatech AI</span>
              <Link href="/contact" className="font-bold text-[#00d9ff] hover:underline">
                Contact Operations
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="px-5 py-20 text-center border-y border-slate-800/80 bg-[radial-gradient(ellipse_at_center,rgba(0,217,255,0.09),transparent_65%)]">
        <div className="max-w-xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">
            Ready to Secure Your Infrastructure?
          </h2>
          <p className="text-slate-400 text-[15px] mb-8">
            The Vidatech Vault is a restricted area for approved operators only.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#00d9ff] to-[#0088ff] text-[#020617] font-bold shadow-[0_0_30px_rgba(0,217,255,0.4)] hover:shadow-[0_0_46px_rgba(0,217,255,0.7)] hover:-translate-y-0.5 transition-all duration-300"
          >
            <IconLock />
            <span>Request Access</span>
          </Link>
        </div>
      </section>

    </main>
  );
}
