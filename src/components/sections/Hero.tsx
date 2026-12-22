import Link from "next/link";
import { VidatechLogo } from "@/components/layout/Navbar";
import {
  Rocket,
  LayoutGrid,
  ArrowRight,
  Code2,
  Landmark,
  CloudCog,
  ShieldCheck,
  Headset,
  Zap,
  Wifi,
  GraduationCap,
  ShoppingCart,
  CheckCircle2,
  Trophy,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

const FEATURE_STRIP = [
  {
    icon: Code2,
    color: "text-[#18d6ff]",
    title: "Software Development",
    subtitle: "Web, Mobile & Desktop",
  },
  {
    icon: Landmark,
    color: "text-[#14e393]",
    title: "Digital Services",
    subtitle: "SHA, KRA, eCitizen & More",
  },
  {
    icon: CloudCog,
    color: "text-[#18d6ff]",
    title: "Remote Services",
    subtitle: "Online Support & Solutions",
  },
  {
    icon: ShieldCheck,
    color: "text-[#14e393]",
    title: "Reliable & Secure",
    subtitle: "Your Data, Our Priority",
  },
  {
    icon: Headset,
    color: "text-[#18d6ff]",
    title: "Professional Support",
    subtitle: "Always Here to Help",
  },
  {
    icon: Zap,
    color: "text-[#14e393]",
    title: "Innovative Solutions",
    subtitle: "For a Smarter Future",
  },
];

const SOFTWARE_SYSTEMS = [
  {
    title: "WiFi Management System",
    desc: "Manage your WiFi users with ease.",
    icon: Wifi,
    variant: "blue" as const,
    iconColor: "text-[#18d6ff]",
    href: "/services#wifi",
  },
  {
    title: "School Management System",
    desc: "Digitalize your school operations.",
    icon: GraduationCap,
    variant: "mint" as const,
    iconColor: "text-[#14e393]",
    href: "/services#school",
  },
  {
    title: "Shop Management System",
    desc: "Manage your shop or business efficiently.",
    icon: ShoppingCart,
    variant: "blue" as const,
    iconColor: "text-[#18d6ff]",
    href: "/services#shop",
  },
];

const KEY_SERVICES = [
  "Programming in All Languages (Python, Java, C++, JavaScript, etc.)",
  "SHA, KRA, eCitizen, HELB, NTSA & More",
  "Software Rental & Custom Development",
  "Computer Training & Digital Skills",
  "Website Design & Hosting",
  "Remote Technical Support",
  "Data Entry, Typing & Printing",
];

export function Hero() {
  return (
    <div className="bg-[#020918] text-white">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-cyan-500/20">
        {/* Background Atmospheric Tech Visual */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_45%,rgba(14,115,215,0.34)_0%,rgba(4,24,62,0.8)_45%,#020918_82%)]" />
        <div
          className="absolute inset-0 opacity-25 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, rgba(24,214,255,0.18) 0%, transparent 45%), radial-gradient(circle at 80% 70%, rgba(20,227,147,0.16) 0%, transparent 45%)",
          }}
        />
        {/* Subtle glowing circuit grid */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(24,214,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(24,214,255,0.15) 1px, transparent 1px)",
            backgroundSize: "54px 54px",
          }}
        />

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8 py-12 lg:py-16 grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6 z-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-1">
              Welcome to
            </h2>
            <h1 className="text-5xl sm:text-6xl xl:text-[68px] font-extrabold tracking-tight leading-none mb-3">
              <span className="text-white">VIDA</span>
              <span className="vidatech-text-gradient">TECH</span>
            </h1>

            <p className="text-lg sm:text-[22px] font-bold text-white pb-3 mb-4 border-b border-cyan-400/50 inline-block">
              Technology. Innovation. Digital Solutions.
            </p>

            <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-lg mb-8">
              Your trusted ICT partner in Kenya – offering software development,
              digital services, online solutions and powerful software systems.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="/contact" className="btn-cyan px-6 py-3 text-sm sm:text-base">
                <Rocket className="w-4 h-4 fill-[#021020]" />
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/services"
                className="btn-outline-pill px-6 py-3 text-sm sm:text-base"
              >
                <LayoutGrid className="w-4 h-4" />
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Visual Composition: Globe + Server Racks + Branded Laptop */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[300px] sm:min-h-[350px]">
            {/* Glowing Digital Globe Backdrop */}
            <div className="relative w-full max-w-[560px] flex items-center justify-center">
              <div className="absolute -top-6 right-12 w-56 h-56 sm:w-72 sm:h-72 rounded-full border border-cyan-400/35 bg-[radial-gradient(circle_at_35%_35%,rgba(24,214,255,0.45),rgba(10,70,170,0.22)_60%,transparent_75%)] shadow-[0_0_70px_rgba(24,214,255,0.35)] pointer-events-none">
                {/* Latitude / Longitude Rings */}
                <div className="absolute inset-3 rounded-full border border-cyan-300/30 border-dashed" />
                <div className="absolute inset-y-2 left-1/4 right-1/4 rounded-full border border-cyan-300/25" />
                <div className="absolute inset-x-2 top-1/3 bottom-1/3 rounded-full border border-cyan-300/25" />
              </div>

              {/* Server Racks Accent on Far Right */}
              <div className="hidden sm:flex flex-col gap-1.5 absolute right-0 top-4 bottom-4 w-24 bg-[#031026]/90 border border-cyan-400/30 rounded-lg p-2 shadow-[0_0_30px_rgba(0,180,255,0.2)]">
                {[...Array(8)].map((_, idx) => (
                  <div
                    key={idx}
                    className="flex-1 rounded bg-[#071c3d] border border-cyan-500/25 px-1.5 flex items-center justify-between"
                  >
                    <span className="w-8 h-1 rounded-full bg-cyan-400/40" />
                    <span className="flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#14e393] animate-pulse" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#18d6ff]" />
                    </span>
                  </div>
                ))}
              </div>

              {/* Neon Energy Swirls Under Laptop */}
              <div className="absolute -bottom-5 left-4 right-10 h-16 rounded-full bg-[radial-gradient(ellipse,rgba(20,227,147,0.45)_0%,rgba(24,214,255,0.35)_45%,transparent_75%)] blur-md pointer-events-none" />

              {/* Laptop Mockup with VIDATECH Screen */}
              <div className="relative z-10 w-[86%] sm:w-[76%] mr-auto sm:mr-14">
                {/* Screen Frame */}
                <div className="rounded-t-2xl border-2 border-slate-500/60 bg-gradient-to-br from-[#06183a] via-[#04112c] to-[#020816] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_40px_rgba(24,214,255,0.28)]">
                  <div className="aspect-[16/10] rounded-lg bg-[radial-gradient(circle_at_50%_40%,#0b3b75_0%,#03122b_70%,#020918_100%)] border border-cyan-400/30 flex flex-col items-center justify-center p-4">
                    <VidatechLogo size="lg" />
                    <div className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-wide">
                      <span className="text-white">VIDA</span>
                      <span className="text-[#1ad2ff]">TECH</span>
                    </div>
                  </div>
                </div>
                {/* Laptop Keyboard Deck */}
                <div className="h-4 sm:h-5 mx-[-4%] rounded-b-xl bg-gradient-to-b from-slate-300 via-slate-400 to-slate-600 shadow-[0_10px_25px_rgba(0,0,0,0.75)] flex items-center justify-center">
                  <div className="w-16 h-1 rounded-full bg-slate-600/70" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="glow-bar-bottom" />
      </section>

      {/* 2. 6-COLUMN CAPABILITIES STRIP */}
      <section className="bg-[#030d21] border-b border-cyan-500/20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-y md:divide-y-0 md:divide-x divide-cyan-400/25">
            {FEATURE_STRIP.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col items-center text-center px-4 py-3 gap-2"
                >
                  <Icon className={`w-8 h-8 ${item.color} stroke-[2]`} />
                  <h3 className="text-sm sm:text-[15px] font-bold text-white leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300">{item.subtitle}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. MAIN 3-PANEL CONTENT SECTION */}
      <section
        id="software-solutions"
        className="relative py-8 lg:py-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(12,72,135,0.28)_0%,#020918_75%)]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 grid lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Panel: Our Services */}
          <div className="lg:col-span-3 vt-panel p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-1 h-5 rounded-full bg-[#14e393]" />
                <span className="text-sm font-bold text-[#14e393]">
                  Our Services
                </span>
              </div>

              <h2 className="text-2xl sm:text-[28px] font-extrabold text-white leading-tight mb-4">
                Comprehensive Digital Solutions
              </h2>

              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                From programming and online services to custom software and
                training, we provide everything you need in one place.
              </p>
            </div>

            <div>
              <Link
                href="/services"
                className="btn-cyan px-6 py-2.5 text-sm w-full sm:w-auto"
              >
                <span>View All Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Center Panel: Software Solutions */}
          <div className="lg:col-span-6 vt-panel p-6 flex flex-col justify-between">
            <div className="mb-5">
              <div className="flex items-center gap-2.5 mb-1">
                <span className="w-1 h-6 rounded-full bg-[#14e393]" />
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                  Software Solutions
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 pl-3.5">
                Powerful and reliable systems for your business and institution.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 flex-1">
              {SOFTWARE_SYSTEMS.map((sys) => {
                const Icon = sys.icon;
                return (
                  <div
                    key={sys.title}
                    className={`${
                      sys.variant === "mint"
                        ? "vt-subcard-mint"
                        : "vt-subcard-blue"
                    } p-5 flex flex-col items-center text-center justify-between gap-4`}
                  >
                    <div className="flex flex-col items-center gap-3">
                      <Icon className={`w-10 h-10 ${sys.iconColor}`} />
                      <h3 className="text-base font-bold text-white leading-snug">
                        {sys.title}
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {sys.desc}
                      </p>
                    </div>

                    <Link
                      href={sys.href}
                      className="btn-outline-pill px-4 py-1.5 text-xs"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Our Key Services */}
          <div
            id="key-services"
            className="lg:col-span-3 vt-panel p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-1 h-6 rounded-full bg-[#14e393]" />
                <h2 className="text-xl font-extrabold text-white">
                  Our Key Services
                </h2>
              </div>

              <ul className="space-y-2.5 mb-6">
                {KEY_SERVICES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-200 leading-snug">
                    <CheckCircle2 className="w-4 h-4 text-[#14e393] fill-[#14e393]/20 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end">
              <Link
                href="/contact"
                className="btn-outline-pill px-5 py-2 text-xs"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BOTTOM PARTNER CTA & CONTACT BAR */}
      <section className="relative bg-[#020a1a] border-t border-cyan-400/35 shadow-[0_-4px_28px_rgba(24,214,255,0.2)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-5 flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Partner Headline */}
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center shrink-0">
              <Trophy className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                Partner with{" "}
                <span className="text-white">VIDA</span>
                <span className="vidatech-text-gradient">TECH</span> Today!
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Let&apos;s build a smarter, more connected digital future together.
              </p>
            </div>
          </div>

          {/* Contact Info Columns */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs sm:text-sm text-slate-200">
            <div className="flex items-center gap-2.5 lg:border-l lg:border-cyan-500/30 lg:pl-6">
              <Phone className="w-4 h-4 text-[#14e393] shrink-0" />
              <div className="leading-tight">
                <p>+254 700 123 456</p>
                <p>+254 712 987 654</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 lg:border-l lg:border-cyan-500/30 lg:pl-6">
              <Mail className="w-4 h-4 text-[#14e393] shrink-0" />
              <div className="leading-tight">
                <p>info@vidatech.co.ke</p>
                <p>support@vidatech.co.ke</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 lg:border-l lg:border-cyan-500/30 lg:pl-6">
              <MapPin className="w-4 h-4 text-[#14e393] shrink-0" />
              <div className="leading-tight">
                <p>Kakamega Town,</p>
                <p>Kenya</p>
              </div>
            </div>
          </div>

          {/* Get in Touch Button */}
          <Link
            href="/contact"
            className="btn-mint px-6 py-3 text-sm shrink-0"
          >
            <span>Get in Touch</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
