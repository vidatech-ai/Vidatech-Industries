import { PROJECTS } from "@/lib/constants";
import Link from "next/link";

const STATUS_STYLE: Record<string, string> = {
  "Live":        "bg-green-500/10 text-green-400 border-green-500/20",
  "In Progress": "bg-amber-500/10 text-amber-400 border-amber-500/20",
};
const STATUS_DOT: Record<string, string> = {
  "Live":        "bg-green-400 pulse-dot",
  "In Progress": "bg-amber-400",
};
const PILLARS = [
  { icon: "🎯", title: "Practical First", desc: "Every course and service is built around real projects, real problems, and real outcomes." },
  { icon: "💡", title: "Accessible Tech", desc: "Technology should be understandable and useful for everyone — from students to business owners." },
  { icon: "🚀", title: "Real Opportunities", desc: "Our training prepares you for employment, freelancing, entrepreneurship, or building your own technology." },
  { icon: "🌍", title: "Digital Empowerment", desc: "We are building a community of digitally empowered people who can learn, create, and generate opportunities." },
];

export function ProjectsSection() {
  return (
    <>
      <section className="py-28 bg-[#05070A] relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 glow-line" />
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-10 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <p className="label mb-3">Who We Are</p>
              <h2 className="section-title mb-6">From Ideas to <span className="accent-gradient">Digital Solutions</span></h2>
              <p className="text-[#8B96A5] text-base leading-relaxed mb-5">
                Vidatech Industries is a modern digital technology company dedicated to providing reliable digital services while empowering individuals and businesses with practical technology skills.
              </p>
              <p className="text-[#8B96A5] text-base leading-relaxed mb-8">
                We believe technology should not only be accessible but also understandable, useful, and capable of creating real opportunities — whether you need a digital solution for your business or want to learn how to code.
              </p>
              <Link href="/about" className="btn-secondary">Learn More About Us →</Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {PILLARS.map((p) => (
                <div key={p.title} className="card p-6 flex flex-col gap-3">
                  <span className="text-2xl">{p.icon}</span>
                  <h3 className="text-white font-semibold text-sm">{p.title}</h3>
                  <p className="text-[#8B96A5] text-xs leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-[#00BFFF]/15 bg-gradient-to-r from-[#00BFFF]/5 via-transparent to-violet-600/5 p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="label mb-3">Skills Training Platform</p>
                <h3 className="text-white font-bold text-2xl mb-4">Learn to Code. Build Real Projects.</h3>
                <p className="text-[#8B96A5] text-sm leading-relaxed mb-6">
                  Our training covers programming, web development, software engineering, networking, cybersecurity, AI, digital entrepreneurship, and more.
                </p>
                <Link href="/services" className="btn-primary">Start Learning →</Link>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {["Python", "Web Dev", "Cybersecurity", "AI & ML", "Networking", "Digital Business"].map((skill) => (
                  <div key={skill} className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white/3 border border-white/6">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00BFFF] flex-shrink-0" />
                    <span className="text-white text-sm font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 glow-line" />
      </section>
      <section className="py-28 bg-[#0B1017] grid-bg relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 glow-line" />
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-10 relative">
          <div className="text-center mb-16">
            <p className="label">Real Work</p>
            <div className="divider mx-auto mt-3 mb-5" />
            <h2 className="section-title mb-4">Built, Not Just <span className="accent-gradient">Designed</span></h2>
            <p className="text-[#8B96A5] text-base max-w-xl mx-auto">Every project is real software — conceived, engineered, and deployed by Vidatech Industries.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {PROJECTS.map((p, i) => (
              <div key={p.id} className="card p-7 flex flex-col gap-5 relative overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00BFFF]/30 to-transparent" />
                <span className="mono text-6xl font-bold text-white/4 absolute top-4 right-5 select-none leading-none">0{i + 1}</span>
                <span className={"self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full border mono text-xs font-medium " + (STATUS_STYLE[p.status] ?? STATUS_STYLE["In Progress"])}>
                  <span className={"w-1.5 h-1.5 rounded-full " + (STATUS_DOT[p.status] ?? "bg-amber-400")} />
                  {p.status}
                </span>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2 group-hover:text-[#00BFFF] transition-colors">{p.title}</h3>
                  <p className="text-[#8B96A5] text-sm leading-relaxed">{p.description}</p>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {p.tags.map((t) => (<span key={t} className="tag">{t}</span>))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-12">
            <Link href="/projects" className="btn-secondary">View All Projects →</Link>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 glow-line" />
      </section>
    </>
  );
}
