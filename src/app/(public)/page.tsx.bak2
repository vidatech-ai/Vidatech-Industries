import Link from "next/link";
import {
  Rocket,
  Shield,
  Zap,
  Globe,
  Code2,
  Server,
  Cpu,
  Terminal,
  ArrowRight,
  CheckCircle2,
  Lock,
  Wifi,
  Database,
  Layers,
  Sparkles,
  PhoneCall,
  Mail,
  MapPin,
  ExternalLink
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-[#00d9ff]/30 selection:text-[#00d9ff] font-sans antialiased overflow-x-hidden">
      
      {/* IMMERSIVE HERO WITH NEXUS BACKGROUND */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden">
        {/* Absolute Background Image with Deep Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 filter brightness-75 contrast-125"
            style={{ backgroundImage: `url('/nexus-bg.png')` }}
          />
          {/* Radial & Linear Vignettes for high-end cinematic depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/70 to-[#020617]/40" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(2,6,23,0.85)_80%)]" />
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto text-center flex flex-col items-center">
          
          {/* Glowing Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#00d9ff]/10 border border-[#00d9ff]/30 backdrop-blur-md mb-8 shadow-[0_0_25px_rgba(0,217,255,0.2)] animate-pulse">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00d9ff] shadow-[0_0_10px_#00d9ff]" />
            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#00d9ff]">
              Vidatech Global Network Nexus • Active
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl sm:text-7xl xl:text-8xl font-extrabold tracking-tight mb-6 leading-tight">
            ENGINEERING THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d9ff] via-[#3b82f6] to-[#00e6a0] drop-shadow-[0_0_35px_rgba(0,217,255,0.4)]">
              DIGITAL FUTURE
            </span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-3xl text-lg sm:text-2xl text-slate-300 font-light leading-relaxed mb-10">
            Welcome to <strong className="text-white font-semibold">Vidatech Industries</strong>. We build impenetrable software infrastructure, enterprise-grade cloud systems, and elite autonomous digital solutions for Kenya and the world.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-5 mb-16">
            <Link
              href="/vault"
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-[#00d9ff] to-[#0088ff] text-[#020617] font-bold text-base shadow-[0_0_30px_rgba(0,217,255,0.4)] hover:shadow-[0_0_45px_rgba(0,217,255,0.7)] hover:scale-105 transition-all duration-300"
            >
              <Lock className="w-5 h-5" />
              <span>Enter Secure Vault</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-white font-semibold text-base border border-slate-700/80 backdrop-blur-xl hover:border-[#00d9ff]/50 transition-all duration-300"
            >
              <Cpu className="w-5 h-5 text-[#00d9ff]" />
              <span>Explore Architecture</span>
            </Link>
          </div>

          {/* Metrics / Highlights Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-5xl">
            {[
              { label: "Core Security", value: "100%", desc: "Encrypted & Isolated" },
              { label: "Network Uptime", value: "99.9%", desc: "Autonomous Watchdog" },
              { label: "Architecture", value: "Modular", desc: "Next.js & TypeScript" },
              { label: "Global Reach", value: "24/7", desc: "Active Operations" },
            ].map((stat, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800/80 backdrop-blur-xl text-left hover:border-[#00d9ff]/40 transition-colors">
                <div className="text-2xl sm:text-3xl font-black text-[#00d9ff] mb-1">{stat.value}</div>
                <div className="text-sm font-bold text-white mb-0.5">{stat.label}</div>
                <div className="text-xs text-slate-400">{stat.desc}</div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CORE CAPABILITIES SECTION */}
      <section className="py-24 px-6 relative bg-gradient-to-b from-[#020617] via-[#090d16] to-[#020617]">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs uppercase tracking-widest text-[#00d9ff] font-bold mb-3">Next-Gen Ecosystem</h2>
            <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
              POWERED BY ELITE TECHNOLOGY
            </h3>
            <p className="text-slate-400 text-base sm:text-lg">
              Engineered from the ground up for absolute performance, multi-tenancy, and unbreakable reliability.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Server,
                title: "Autonomous Cloud Infrastructure",
                desc: "Real-time router diagnostics, automated watchdog daemons, and zero-downtime server deployments.",
                badge: "Cloud & Network"
              },
              {
                icon: Code2,
                title: "Full-Stack Software Engineering",
                desc: "Custom web apps, school management systems, and high-speed POS applications built with React and Node.",
                badge: "Development"
              },
              {
                icon: Shield,
                title: "Impenetrable Security Systems",
                desc: "Strict Role-Based Access Control (RBAC), secure credential vaulting, and isolated multi-tenant data storage.",
                badge: "Enterprise Security"
              }
            ].map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div key={idx} className="group relative p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-[#00d9ff]/50 transition-all duration-300 backdrop-blur-xl flex flex-col justify-between">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#00d9ff]/5 rounded-full blur-2xl group-hover:bg-[#00d9ff]/10 transition-all" />
                  
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-14 h-14 rounded-xl bg-[#00d9ff]/10 border border-[#00d9ff]/30 flex items-center justify-center text-[#00d9ff] group-hover:scale-110 transition-transform">
                        <IconComp className="w-7 h-7" />
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                        {item.badge}
                      </span>
                    </div>

                    <h4 className="text-xl font-bold text-white mb-3 group-hover:text-[#00d9ff] transition-colors">
                      {item.title}
                    </h4>
                    
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                      {item.desc}
                    </p>
                  </div>

                  <Link href="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-[#00d9ff] group-hover:translate-x-1 transition-transform">
                    <span>Learn more</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SYSTEM STATUS & ARCHITECTURE BANNER */}
      <section className="py-20 px-6 relative border-y border-slate-800/80 bg-slate-950/40">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#00e6a0]/10 border border-[#00e6a0]/30 text-[#00e6a0] text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-4 h-4" />
              Production Ready
            </div>
            
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-6">
              Built for Absolute Precision and Zero Failures.
            </h3>
            
            <p className="text-slate-300 text-base leading-relaxed mb-8">
              Vidatech Industries delivers robust enterprise solutions designed to streamline operations across institutions, networks, and commercial ventures with lightning-fast response times.
            </p>

            <div className="space-y-4">
              {[
                "Advanced Multi-Tenant Architecture & RBAC",
                "Automated Network Watchdog & Keepalive Daemons",
                "Instant AJAX UI Responses & Real-Time Sync"
              ].map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#00e6a0] flex-shrink-0" />
                  <span className="text-sm sm:text-base text-slate-200 font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#00d9ff]/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <Terminal className="w-6 h-6 text-[#00d9ff]" />
                  <span className="font-mono text-sm text-slate-200 font-bold">vidatech-core-system</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-xs text-emerald-400 font-mono font-bold">ONLINE</span>
                </div>
              </div>

              <div className="space-y-3 font-mono text-xs sm:text-sm text-slate-300 bg-slate-950 p-5 rounded-xl border border-slate-800/80">
                <div className="text-[#00d9ff]">&gt; Initializing Vidatech Nexus Cluster...</div>
                <div>[OK] Secure Auth & RBAC modules loaded.</div>
                <div>[OK] Router Watchdog daemon active (192.168.1.1).</div>
                <div>[OK] Database synchronization & Convex backend connected.</div>
                <div className="text-[#00e6a0]">&gt; System ready for enterprise deployment.</div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs text-slate-400">Maintained by Vidatech AI</span>
                <Link href="/contact" className="inline-flex items-center gap-2 text-xs font-bold text-[#00d9ff] hover:underline">
                  <span>Contact Operations</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/80 py-12 px-6 bg-slate-950">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <div className="text-xl font-black tracking-tight text-white mb-1">
              VIDA<span className="text-[#00d9ff]">TECH</span> INDUSTRIES
            </div>
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} Vidatech Industries. All rights reserved. Engineered for excellence.
            </p>
          </div>

          <div className="flex items-center gap-6 text-sm text-slate-400">
            <Link href="/" className="hover:text-[#00d9ff] transition-colors">Home</Link>
            <Link href="/services" className="hover:text-[#00d9ff] transition-colors">Services</Link>
            <Link href="/about" className="hover:text-[#00d9ff] transition-colors">About</Link>
            <Link href="/vault" className="hover:text-[#00d9ff] transition-colors">Vault</Link>
            <Link href="/contact" className="hover:text-[#00d9ff] transition-colors">Contact</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}
