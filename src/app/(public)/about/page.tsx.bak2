import Link from "next/link";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Footer } from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <PageWrapper className="bg-[#05070A] text-white">
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00BFFF]/10 border border-[#00BFFF]/30 text-[#00BFFF] text-xs font-bold tracking-wider uppercase mb-4">
              About Us
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#00BFFF] to-[#7C3AED]">
              Vidatech Industries
            </h1>
            <p className="text-lg text-[#8B96A5] max-w-2xl mx-auto leading-relaxed">
              Vidatech Industries is a modern digital technology company based in Kakamega, Kenya. We provide reliable
              online digital services, custom software development, and secure personal cloud storage so you can access
              your important files from anywhere, on any device.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {[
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
            ].map((item, idx) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl border border-[#0B1017]/80 bg-[#0B1017]/50 backdrop-blur-sm hover:border-[#00BFFF]/50 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 bg-[#00BFFF]/10 border border-[#00BFFF]/20 text-[#00BFFF] font-bold group-hover:bg-[#00BFFF] group-hover:text-[#05070A] transition-all">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-[#00BFFF] transition-colors">{item.title}</h3>
                <p className="text-[#8B96A5] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-[#0B1017]/40 pt-16 mb-16">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <span className="w-1 h-6 bg-[#00BFFF] rounded-full" />
              Our Pillars
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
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
              ].map((p) => (
                <div
                  key={p.title}
                  className="p-6 rounded-2xl border border-[#0B1017]/80 bg-[#0B1017]/50"
                >
                  <h3 className="text-lg font-bold mb-3">{p.title}</h3>
                  <p className="text-[#8B96A5] text-sm leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#0B1017]/40 pt-16">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <span className="w-1 h-6 bg-[#00BFFF] rounded-full" />
              Contact Us
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex items-start gap-4">
                <span className="mt-1 w-6 h-6 rounded-full bg-[#00BFFF]/20 flex items-center justify-center text-[#00BFFF] text-xs flex-shrink-0">📞</span>
                <div>
                  <p className="font-semibold">Call Us</p>
                  <p className="text-[#8B96A5] text-sm">0113259315</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="mt-1 w-6 h-6 rounded-full bg-[#00BFFF]/20 flex items-center justify-center text-[#00BFFF] text-xs flex-shrink-0">✉️</span>
                <div>
                  <p className="font-semibold">Email (Company)</p>
                  <a href="mailto:vidatechcompany@gmail.com" className="text-[#00BFFF] hover:underline text-sm">vidatechcompany@gmail.com</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="mt-1 w-6 h-6 rounded-full bg-[#00BFFF]/20 flex items-center justify-center text-[#00BFFF] text-xs flex-shrink-0">✉️</span>
                <div>
                  <p className="font-semibold">Email (Personal)</p>
                  <a href="mailto:muratidavid002@gmail.com" className="text-[#00BFFF] hover:underline text-sm">muratidavid002@gmail.com</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </PageWrapper>
  );
}
