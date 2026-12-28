"use client";

import Link from "next/link";
import { PageWrapper, SectionTitle, SectionSpacer } from "@/components/layout/PageWrapper";
import { Footer } from "@/components/layout/Footer";

const CONTACT_METHODS = [
  {
    label: "Phone",
    icon: "📞",
    value: "0113259315",
    href: "tel:0113259315",
    sub: "David Murati — Mr. Stark",
  },
  {
    label: "Company Email",
    icon: "✉️",
    value: "vidatechcompany@gmail.com",
    href: "mailto:vidatechcompany@gmail.com",
    sub: "Company email — general inquiries",
  },
  {
    label: "Personal Email",
    icon: "✉️",
    value: "muratidavid002@gmail.com",
    href: "mailto:muratidavid002@gmail.com",
    sub: "Personal email — direct contact",
  },
  {
    label: "WhatsApp",
    icon: "💬",
    value: "Chat on WhatsApp",
    href: "https://wa.me/254700123456",
    sub: "Message us directly",
    external: true,
  },
  {
    label: "Location",
    icon: "📍",
    value: "Kakamega, Kenya",
    href: null,
    sub: "Masinde Muliro University of Science and Technology area",
  },
];

export default function ContactPage() {
  return (
    <PageWrapper className="min-h-[calc(100vh-70px)]">
      <SectionTitle
        label="Contact Us"
        title="Get in Touch"
        desc="Have a project, question, or need help with an online service? Reach out any way you prefer."
      />

      <SectionSpacer />

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact methods */}
        <div className="space-y-8">
          {CONTACT_METHODS.map((method) => (
            <div key={method.label} className="p-8 rounded-2xl bg-[#0b132b] border border-cyan-500/20 hover:border-cyan-400/60 shadow-xl transition-all duration-300 group flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-3 text-white">
                  <span className="w-8 h-8 rounded-xl bg-cyan-500/15 flex items-center justify-center text-[#00BFFF] text-base flex-shrink-0">
                    {method.icon}
                  </span>
                  {method.label}
                </h3>
                {method.href ? (
                  <a
                    href={method.href}
                    target={method.external ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="text-[#00BFFF] font-bold hover:text-[#38BDF8] hover:underline transition-colors block mb-2 text-lg"
                  >
                    {method.value}
                  </a>
                ) : (
                  <p className="text-2xl font-bold text-white">{method.value}</p>
                )}
                <p className="text-slate-300 text-sm mt-2">{method.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Contact form */}
        <div className="p-8 sm:p-12 rounded-2xl bg-[#0b132b] border border-cyan-500/20 shadow-xl backdrop-blur-sm">
          <h3 className="text-xl font-bold mb-6 text-white">Send us a message</h3>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-slate-400 mb-2 font-medium">Name</label>
                <input
                  type="text"
                  placeholder="Your full name"
                  className="w-full bg-[#020B1D] border border-slate-700 rounded-xl px-5 py-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#00BFFF] focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2 font-medium">Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full bg-[#020B1D] border border-slate-700 rounded-xl px-5 py-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#00BFFF] focus:border-transparent transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2 font-medium">Service needed</label>
              <select className="w-full bg-[#020B1D] border border-slate-700 rounded-xl px-5 py-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#00BFFF] focus:border-transparent transition-all">
                <option>Online Government Service (KRA, eCitizen, HELB, etc.)</option>
                <option>Custom Software / Programming</option>
                <option>AI Installation & Integration</option>
                <option>Account Recovery</option>
                <option>IT Support & Repair</option>
                <option>Tech Skills Training</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2 font-medium">Message</label>
              <textarea
                placeholder="Tell us what you need help with..."
                rows={5}
                className="w-full bg-[#020B1D] border border-slate-700 rounded-xl px-5 py-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#00BFFF] focus:border-transparent transition-all"
              />
            </div>
            <button
              type="submit"
              className="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-[#00BFFF] to-[#0088ff] text-[#030712] font-bold shadow-[0_0_25px_rgba(0,191,255,0.4)] hover:scale-[1.02] transition-all duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </PageWrapper>
  );
}
