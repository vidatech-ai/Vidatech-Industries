"use client";

import Link from "next/link";
import { PageWrapper, SectionTitle, SectionSpacer } from "@/components/layout/PageWrapper";
import { Footer } from "@/components/layout/Footer";

const ONLINE_SERVICES = [
  { name: "SHA (Social Health Authority)", desc: "Registration, household member updates, and benefit management." },
  { name: "KRA Services", desc: "iTax account registration, eTIMS, KRA PIN retrieval, tax obligation checks, and returns filing." },
  { name: "eCitizen Services", desc: "Passport applications, birth certificates, good conduct, driving licence renewals, and more." },
  { name: "NTSA Services", desc: "Vehicle registration, logbook transfers, TIMS bookings, driving licence renewals, and inspection." },
  { name: "HELB Services", desc: "Undergraduate and TVET loan applications, scholarship applications, and loan status checking." },
  { name: "KUCCPS Services", desc: "Course placement applications, revision of choices, and trainee loan processing." },
  { name: "Business Registration (BRS)", desc: "Company names, business name registration, annual returns, and searches." },
  { name: "NSSF Services", desc: "Registration, contribution status, and benefits." },
  { name: "NHIF / Insurance", desc: "Health insurance registration, renewals, and transfers." },
  { name: "TSC Services", desc: "Teacher registration, online applications, and portal support." },
  { name: "eTIMS Onboarding", desc: "Onboarding and KRA eTIMS compliance for businesses." },
  { name: "Other Government Portals", desc: "County services, eCitizen payments, and other online portals." },
];

const TECH_SERVICES = [
  { title: "Software Creation", desc: "Custom web apps, desktop software, and digital systems tailored to your business needs.", icon: "💻" },
  { title: "Everything Related to Programming", desc: "Full-stack development with React, Next.js, Node.js, Python, and more.", icon: "⌨️" },
  { title: "AI Installation into Systems", desc: "Integrating AI, automation, and intelligent tools into your websites, apps, and workflows.", icon: "🤖" },
  { title: "Account Recovery", desc: "Recovery of email accounts, social media, government portals, and business accounts.", icon: "🔐" },
  { title: "Web Development", desc: "Modern, fast, and scalable websites, landing pages, and business portals.", icon: "🌐" },
  { title: "Cybersecurity", desc: "Protecting your systems, networks, and data from digital threats.", icon: "🛡️" },
  { title: "Networking & WiFi", desc: "Network setup, hotspot management, and reliable connectivity solutions.", icon: "📶" },
  { title: "IT Support & Repair", desc: "Hardware and software troubleshooting, upgrades, and technical support.", icon: "🔧" },
  { title: "Data & Analytics", desc: "Turning raw data into actionable insights, dashboards, and business decisions.", icon: "📊" },
  { title: "Tech Skills Training", desc: "Practical, project-based coding and digital skills training for all levels.", icon: "🎓" },
];

export default function ServicesPage() {
  return (
    <PageWrapper>
      <SectionTitle
        label="Our Services"
        title="Everything Digital, Handled"
        desc="From government and education online services to custom software, AI integration, account recovery, and personal cloud storage — Vidatech Industries has you covered."
      />

      <SectionSpacer />

      <div className="mb-20">
        <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
          <span className="w-1 h-6 bg-[#00BFFF] rounded-full" />
          Online Government & Education Services
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ONLINE_SERVICES.map((service) => (
            <div
              key={service.name}
              className="p-6 rounded-2xl border border-[#0B1017]/80 bg-[#0B1017]/40 hover:border-[#00BFFF]/60 transition-all duration-300 group"
            >
              <h3 className="font-bold text-[#00BFFF] mb-3">{service.name}</h3>
              <p className="text-[#8B96A5] text-sm leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <SectionSpacer />

      <div className="mb-20">
        <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
          <span className="w-1 h-6 bg-[#7C3AED] rounded-full" />
          Software, Programming & AI Services
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECH_SERVICES.map((service) => (
            <div
              key={service.title}
              className="p-6 rounded-2xl border border-[#0B1017]/80 bg-[#0B1017]/40 hover:border-[#7C3AED]/60 transition-all duration-300 group"
            >
              <div className="text-3xl mb-4">{service.icon}</div>
              <h3 className="font-bold text-white group-hover:text-[#7C3AED] transition-colors mb-3">{service.title}</h3>
              <p className="text-[#8B96A5] text-sm leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <SectionSpacer />

      <div className="text-center p-12 rounded-2xl border border-[#00BFFF]/20 bg-gradient-to-r from-[#00BFFF]/5 via-transparent to-[#7C3AED]/5">
        <h2 className="text-3xl font-bold mb-4">Need a service or custom solution?</h2>
        <p className="text-[#8B96A5] mb-8 max-w-lg mx-auto leading-relaxed">
          Call us on <a href="tel:0113259315" className="text-[#00BFFF] font-semibold hover:underline">0113259315</a> or
          email <a href="mailto:vidatechcompany@gmail.com" className="text-[#00BFFF] font-semibold hover:underline">vidatechcompany@gmail.com</a>.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#00BFFF] text-[#05070A] font-bold hover:bg-[#4fc3ff] transition-colors"
        >
          Contact Us →
        </Link>
      </div>

      <Footer />
    </PageWrapper>
  );
}
