"use client";

import Link from "next/link";
import { PageWrapper, SectionTitle, SectionSpacer } from "@/components/layout/PageWrapper";
import { Footer } from "@/components/layout/Footer";

const CAPABILITIES = [
  {
    title: "Online Government & Education Services",
    desc: "SHA, KRA iTax/eTIMS, eCitizen, NTSA, HELB, KUCCPS, Business Registration, and more — handled professionally online.",
    icon: "G",
  },
  {
    title: "Custom Software & Programming",
    desc: "Web applications, desktop tools, automation, account recovery, and everything related to programming and software creation.",
    icon: "S",
  },
  {
    title: "AI Integration & Installation",
    desc: "Custom AI solutions, intelligent automation, chatbots, and AI installation into your systems and workflows.",
    icon: "A",
  },
  {
    title: "Personal Cloud Vault",
    desc: "Save your files and important documents in your secure Vidatech Vault and access them from any device, anywhere.",
    icon: "V",
  },
  {
    title: "IT Support & Repair",
    desc: "Hardware and software troubleshooting, upgrades, networking, WiFi setup, and reliable technical support.",
    icon: "T",
  },
  {
    title: "Tech Skills Training",
    desc: "Practical, project-based coding and digital skills training for students, professionals, and entrepreneurs.",
    icon: "L",
  },
];

const PILARS = [
  {
    title: "Practical First",
    desc: "Every course and service is built around real projects, real problems, and real outcomes.",
  },
  {
    title: "Accessible Tech",
    desc: "Technology should be understandable and useful for everyone — from students to business owners.",
  },
  {
    title: "Real Opportunities",
    desc: "Our training prepares you for employment, freelancing, entrepreneurship, or building your own technology.",
  },
  {
    title: "Digital Empowerment",
    desc: "Building a community of digitally empowered people who can learn, create, and generate opportunities.",
  },
];

const CONTACTS = [
  {
    label: "Call Us",
    icon: "📞",
    value: "0113259315",
    href: "tel:0113259315",
  },
  {
    label: "Company Email",
    icon: "✉️",
    value: "vidatechcompany@gmail.com",
    href: "mailto:vidatechcompany@gmail.com",
  },
  {
    label: "Personal Email",
    icon: "✉️",
    value: "muratidavid002@gmail.com",
    href: "mailto:muratidavid002@gmail.com",
  },
];

export default function AboutPage() {
  return (
    <PageWrapper>
      <SectionTitle
        label="About Us"
        title="Vidatech Industries"
        desc="Vidatech Industries is a modern digital technology company based in Kakamega, Kenya. We provide reliable online digital services, custom software development, and secure personal cloud storage so you can access your important files from anywhere, on any device."
      />

      <SectionSpacer />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {CAPABILITIES.map((item) => (
          <div
            key={item.title}
            className="p-8 rounded-2xl bg-[#101826] border-2 border-[#00BFFF]/40 hover:border-[#00BFFF]/70 shadow-xl shadow-[#00BFFF]/10 transition-all duration-300 group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 bg-[#00BFFF]/15 border border-[#00BFFF]/40 text-[#00BFFF] font-bold text-xl group-hover:bg-[#00BFFF] group-hover:text-[#02040a] transition-all duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-[#38BDF8] transition-colors">{item.title}</h3>
              <p className="text-[#e2e8f0] text-sm leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <SectionSpacer />

      <div className="border-t border-[#334155] pt-16 mb-20">
        <SectionTitle label="Our Pillars" title="What We Stand For" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILARS.map((p) => (
            <div
              key={p.title}
              className="p-8 rounded-2xl bg-[#101826] border-2 border-[#00BFFF]/40 shadow-xl"
            >
              <h3 className="text-lg font-bold mb-3 text-white">{p.title}</h3>
              <p className="text-[#e2e8f0] text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-[#334155] pt-16">
        <SectionTitle label="Contact Us" title="Get in Touch" />
        <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {CONTACTS.map((c) => (
            <div key={c.label} className="p-6 rounded-2xl bg-[#101826] border-2 border-[#00BFFF]/40 flex items-start gap-4">
              <span className="mt-1 w-10 h-10 rounded-xl bg-[#00BFFF]/15 flex items-center justify-center text-[#00BFFF] text-base flex-shrink-0">
                {c.icon}
              </span>
              <div>
                <p className="font-bold text-white mb-1">{c.label}</p>
                <a
                  href={c.href}
                  className="text-[#00BFFF] hover:text-[#38BDF8] hover:underline text-sm font-medium transition-colors break-all"
                >
                  {c.value}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </PageWrapper>
  );
}
