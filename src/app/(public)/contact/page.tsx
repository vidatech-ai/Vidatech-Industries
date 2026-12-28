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
            <div
              key={method.label}
              className="p-8 rounded-2xl bg-[#101826] border-2 border-[#00BFFF]/40 hover:border-[#00BFFF]/70 shadow-xl shadow-[#00BFFF]/10 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-bold mb-3 flex items-center gap-3 text-white group-hover:text-[#38BDF8] transition-colors">
                  <span className="text-lg flex-shrink-0">{method.icon}</span>
                  {method.label}
                </h3>
                {method.href ? (
                  <a
                    href={method.href}
                    target={method.external ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="text-2xl font-bold text-[#00BFFF] hover:text-[#38BDF8] hover:underline transition-colors block mb-2 break-all"
                  >
                    {method.value}
                  </a>
                ) : (
                  <p className="text-2xl font-bold text-white">{method.value}</p>
                )}
                <p className="text-[#e2e8f0] text-sm">{method.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Contact form */}
        <div className="p-10 rounded-2xl bg-[#101826] border-2 border-[#00BFFF]/40 shadow-xl backdrop-blur-sm">
          <h3 className="text-xl font-bold mb-6 text-white">Send us a message</h3>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-[#e2e8f0] mb-2 font-medium">Name</label>
                <input
                  type="text"
                  placeholder="Your full name"
                  className="w-full bg-[#020B1D] border border-[#334155] rounded-xl px-5 py-4 text-white placeholder-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#00BFFF] focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm text-[#e2e8f0] mb-2 font-medium">Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full bg-[#020B1D] border border-[#334155] rounded-xl px-5 py-4 text-white placeholder-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#00BFFF] focus:border-transparent transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-[#e2e8f0] mb-2 font-medium">Service needed</label>
              <select className="w-full bg-[#020B1D] border border-[#334155] rounded-xl px-5 py-4 text-white placeholder-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#00BFFF] focus:border-transparent transition-all">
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
              <label className="block text-sm text-[#e2e8f0] mb-2 font-medium">Message</label>
              <textarea
                placeholder="Tell us what you need help with..."
                rows={5}
                className="w-full bg-[#020B1D] border border-[#334155] rounded-xl px-5 py-4 text-white placeholder-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#00BFFF] focus:border-transparent transition-all"
              />
            </div>
            <button
              type="submit"
              className="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-[#00BFFF] to-[#0088ff] text-[#030712] font-bold hover:bg-[#38BDF8] transition-colors shadow-[0_0_20px_rgba(0,191,255,0.3)]"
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
