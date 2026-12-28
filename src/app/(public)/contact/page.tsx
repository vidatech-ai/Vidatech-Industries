"use client";

import Link from "next/link";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Footer } from "@/components/layout/Footer";

export default function ContactPage() {
  return (
    <PageWrapper className="bg-[#05070A] text-white min-h-[calc(100vh-70px)]">
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00BFFF]/10 border border-[#00BFFF]/30 text-[#00BFFF] text-xs font-bold tracking-wider uppercase mb-4">
              Contact Us
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#00BFFF] to-[#7C3AED]">
              Get in Touch
            </h1>
            <p className="text-lg text-[#8B96A5] max-w-xl mx-auto leading-relaxed">
              Have a project, question, or need help with an online service? Reach out any way you prefer.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact methods */}
            <div className="space-y-8">
              <div className="p-6 rounded-2xl border border-[#0B1017]/80 bg-[#0B1017]/50">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-[#00BFFF] rounded-full" />
                  Phone
                </h3>
                <a href="tel:0113259315" className="text-2xl font-bold text-[#00BFFF] hover:underline transition-colors">
                  0113259315
                </a>
                <p className="mt-2 text-[#8B96A5] text-sm">David Murati — Mr. Stark</p>
              </div>

              <div className="p-6 rounded-2xl border border-[#0B1017]/80 bg-[#0B1017]/50">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-[#00BFFF] rounded-full" />
                  Email
                </h3>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="mailto:vidatechcompany@gmail.com"
                      className="text-[#00BFFF] font-semibold hover:underline flex items-start gap-2"
                    >
                      <span className="mt-1 flex-shrink-0">✉️</span>
                      vidatechcompany@gmail.com
                    </a>
                    <p className="text-[#8B96A5] text-xs pl-10">Company email — general inquiries</p>
                  </li>
                  <li>
                    <a
                      href="mailto:muratidavid002@gmail.com"
                      className="text-[#00BFFF] font-semibold hover:underline flex items-start gap-2"
                    >
                      <span className="mt-1 flex-shrink-0">✉️</span>
                      muratidavid002@gmail.com
                    </a>
                    <p className="text-[#8B96A5] text-xs pl-10">Personal email — direct contact</p>
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-2xl border border-[#0B1017]/80 bg-[#0B1017]/50">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-[#00BFFF] rounded-full" />
                  WhatsApp
                </h3>
                <a
                  href="https://wa.me/254700123456"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#168f4a] hover:bg-[#19a857] text-white font-semibold transition-colors"
                >
                  <span className="text-xl">💬</span>
                  Chat on WhatsApp
                </a>
              </div>

              <div className="p-6 rounded-2xl border border-[#0B1017]/80 bg-[#0B1017]/50">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-[#00BFFF] rounded-full" />
                  Location
                </h3>
                <p className="text-[#8B96A5] text-sm leading-relaxed">
                  Kakamega, Kenya<br className="hidden sm:block" />
                  Masinde Muliro University of Science and Technology area
                </p>
              </div>
            </div>

            {/* Contact form */}
            <div className="p-8 rounded-2xl border border-[#0B1017]/80 bg-[#0B1017]/50">
              <h3 className="text-xl font-bold mb-6">Send us a message</h3>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <div>
                  <label className="block text-sm text-[#8B96A5] mb-1 font-medium">Name</label>
                  <input
                    type="text"
                    placeholder="Your full name"
                    className="w-full bg-[#020B1D] border border-[#0B1017] rounded-xl px-4 py-3 text-white placeholder-[#4B5563] focus:outline-none focus:ring-2 focus:ring-[#00BFFF] focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#8B96A5] mb-1 font-medium">Email</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full bg-[#020B1D] border border-[#0B1017] rounded-xl px-4 py-3 text-white placeholder-[#4B5563] focus:outline-none focus:ring-2 focus:ring-[#00BFFF] focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#8B96A5] mb-1 font-medium">Service needed</label>
                  <select className="w-full bg-[#020B1D] border border-[#0B1017] rounded-xl px-4 py-3 text-white placeholder-[#4B5563] focus:outline-none focus:ring-2 focus:ring-[#00BFFF] focus:border-transparent transition-all">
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
                  <label className="block text-sm text-[#8B96A5] mb-1 font-medium">Message</label>
                  <textarea
                    placeholder="Tell us what you need help with..."
                    rows={4}
                    className="w-full bg-[#020B1D] border border-[#0B1017] rounded-xl px-4 py-3 text-white placeholder-[#4B5563] focus:outline-none focus:ring-2 focus:ring-[#00BFFF] focus:border-transparent transition-all"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-3 rounded-xl bg-[#00BFFF] text-[#05070A] font-bold hover:bg-[#33ccff] transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </PageWrapper>
  );
}
