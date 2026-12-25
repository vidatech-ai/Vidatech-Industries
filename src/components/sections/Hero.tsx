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
    color: "text-[#00d9ff]",
    title: "Software Development",
    subtitle: "Web, Mobile & Desktop",
  },
  {
    icon: Landmark,
    color: "text-[#00e6a0]",
    title: "Digital Services",
    subtitle: "SHA, KRA, eCitizen & More",
  },
  {
    icon: CloudCog,
    color: "text-[#00d9ff]",
    title: "Remote Services",
    subtitle: "Online Support & Solutions",
  },
  {
    icon: ShieldCheck,
    color: "text-[#00e6a0]",
    title: "Reliable & Secure",
    subtitle: "Your Data, Our Priority",
  },
  {
    icon: Headset,
    color: "text-[#00d9ff]",
    title: "Professional Support",
    subtitle: "Always Here to Help",
  },
  {
    icon: Zap,
    color: "text-[#00e6a0]",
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
    iconColor: "text-[#00d9ff]",
    href: "/services#wifi",
  },
  {
    title: "School Management System",
    desc: "Digitalize your school operations.",
    icon: GraduationCap,
    variant: "mint" as const,
    iconColor: "text-[#00e6a0]",
    href: "/services#school",
  },
  {
    title: "Shop Management System",
    desc: "Manage your shop or business efficiently.",
    icon: ShoppingCart,
    variant: "blue" as const,
    iconColor: "text-[#00d9ff]",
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
    <div className="bg-[#020C22] text-white">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#00d9ff]/20">
        {/* Background Radial & Circuit Gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(8,123,255,0.28)_0%,rgba(3,23,53,0.75)_45%,#020C22_85%)] pointer-events-none" />
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, rgba(0,217,255,0.15) 0%, transparent 45%), radial-gradient(circle at 80% 70%, rgba(0,230,160,0.15) 0%, transparent 45%)",
          }}
        />

        <div className="relative max-w-[1440px] mx-auto px-6 sm:px-12 py-12 lg:py-16 grid lg:grid-cols-12 gap-8 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6 z-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-1">
              Welcome to
            </h2>
            <h1 className="text-5xl sm:text-6xl xl:text-[68px] font-extrabold tracking-tight leading-none mb-3">
              <span className="text-white">VIDA</span>
              <span className="vidatech-text-gradient">TECH</span>
            </h1>

            <p className="text-lg sm:text-[21px] font-bold text-white pb-2 mb-4 border-b border-[#00d9ff]/50 inline-block">
              Technology. Innovation. Digital Solutions.
            </p>

            <p className="text-[#D5E1F0] text-sm sm:text-base leading-relaxed max-w-lg mb-8">
              Your trusted ICT partner in Kenya – offering software development,
              digital services, online solutions and powerful software systems.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="/contact" className="btn-cyan px-7 py-3 text-sm sm:text-base">
                <Rocket className="w-4 h-4 fill-[#020C22]" />
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/services"
                className="btn-outline-pill px-7 py-3 text-sm sm:text-base"
              >
                <LayoutGrid className="w-4 h-4" />
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Visual Composition: Globe + Server Racks + Branded Laptop */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[320px] sm:min-h-[380px]">
            {/* Glowing Digital Globe Backdrop */}
            <div className="relative w-full max-w-[560px] flex items-center justify-center">
              <div className="absolute -top-6 right-10 w-56 h-56 sm:w-72 sm:h-72 rounded-full border border-[#00d9ff]/30 bg-[radial-gradient(circle_at_35%_35%,rgba(0,217,255,0.4),rgba(8,123,255,0.2)_60%,transparent_75%)] shadow-[0_0_80px_rgba(0,217,255,0.3)] pointer-events-none">
                <div className="absolute inset-3 rounded-full border border-[#00d9ff]/25 border-dashed" />
                <div className="absolute inset-y-2 left-1/4 right-1/4 rounded-full border border-[#00d9ff]/20" />
                <div className="absolute inset-x-2 top-1/3 bottom-1/3 rounded-full border border-[#00d9ff]/20" />
              </div>

              {/* Server Racks Accent on Far Right */}
              <div className="hidden sm:flex flex-col gap-1.5 absolute right-0 top-6 bottom-6 w-24 bg-[#031735]/95 border border-[#00d9ff]/30 rounded-lg p-2 shadow-[0_0_30px_rgba(0,217,255,0.2)]">
                {[...Array(8)].map((_, idx) => (
                  <div
                    key={idx}
                    className="flex-1 rounded bg-[#04142E] border border-[#00d9ff]/25 px-1.5 flex items-center justify-between"
                  >
                    <span className="w-8 h-1 rounded-full bg-[#00d9ff]/40" />
                    <span className="flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00e6a0] animate-pulse" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00d9ff]" />
                    </span>
                  </div>
                ))}
              </div>

              {/* Laptop Mockup with VIDATECH Screen */}
              <div className="relative z-10 w-[85%] sm:w-[75%] mr-auto sm:mr-12">
                <div className="rounded-t-2xl border-2 border-slate-500/50 bg-gradient-to-br from-[#06183a] via-[#04142E] to-[#020C22] p-3 shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(0,217,255,0.25)]">
                  <div className="aspect-[16/10] rounded-lg bg-[radial-gradient(circle_at_50%_40%,#08488c_0%,#031735_70%,#020C22_100%)] border border-[#00d9ff]/30 flex flex-col items-center justify-center p-4">
                    <VidatechLogo size="lg" />
                    <div className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-wide">
                      <span className="text-white">VIDA</span>
                      <span className="text-[#00d9ff]">TECH</span>
                    </div>
                  </div>
                </div>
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
      <section className="bg-[#031735] border-b border-[#00d9ff]/20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 py-5">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-y md:divide-y-0 md:divide-x divide-[#00d9ff]/25">
            {FEATURE_STRIP.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col items-center text-center px-4 py-3 gap-1.5"
                >
                  <Icon className={`w-7 h-7 ${item.color} stroke-[2]`} />
                  <h3 className="text-sm font-bold text-white leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#9FB3CC]">{item.subtitle}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. MAIN 3-PANEL CONTENT SECTION */}
      <section
        id="software-solutions"
        className="relative py-10 lg:py-12 bg-[radial-gradient(ellipse_at_50%_0%,rgba(8,123,255,0.22)_0%,#020C22_75%)]"
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Panel: Our Services */}
          <div className="lg:col-span-3 vt-panel p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-1 h-5 rounded-full bg-[#00e6a0]" />
                <span className="text-sm font-bold text-[#00e6a0]">
                  Our Services
                </span>
              </div>

              <h2 className="text-2xl sm:text-[28px] font-extrabold text-white leading-tight mb-4">
                Comprehensive Digital Solutions
              </h2>

              <p className="text-[#D5E1F0] text-sm leading-relaxed mb-6">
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
          <div className="lg:col-span-6 vt-panel p-6 sm:p-7 flex flex-col justify-between">
            <div className="mb-5">
              <div className="flex items-center gap-2.5 mb-1">
                <span className="w-1 h-6 rounded-full bg-[#00e6a0]" />
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                  Software Solutions
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#D5E1F0] pl-3.5">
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
                      <Icon className={`w-9 h-9 ${sys.iconColor}`} />
                      <h3 className="text-base font-bold text-white leading-snug">
                        {sys.title}
                      </h3>
                      <p className="text-xs text-[#D5E1F0] leading-relaxed">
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
            className="lg:col-span-3 vt-panel p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-1 h-6 rounded-full bg-[#00e6a0]" />
                <h2 className="text-xl font-extrabold text-white">
                  Our Key Services
                </h2>
              </div>

              <ul className="space-y-2.5 mb-6">
                {KEY_SERVICES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#D5E1F0] leading-snug">
                    <CheckCircle2 className="w-4 h-4 text-[#00e6a0] fill-[#00e6a0]/20 shrink-0 mt-0.5" />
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
      <section className="relative bg-[#020C22] border-t border-[#00d9ff]/35 shadow-[0_-4px_30px_rgba(0,217,255,0.18)]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 py-5 flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Partner Headline */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center shrink-0">
              <Trophy className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                Partner with{" "}
                <span className="text-white">VIDA</span>
                <span className="vidatech-text-gradient">TECH</span> Today!
              </h3>
              <p className="text-xs sm:text-sm text-[#9FB3CC]">
                Let&apos;s build a smarter, more connected digital future together.
              </p>
            </div>
          </div>

          {/* Contact Info Columns */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs sm:text-sm text-[#D5E1F0]">
            <div className="flex items-center gap-2.5 lg:border-l lg:border-[#00d9ff]/30 lg:pl-6">
              <Phone className="w-4 h-4 text-[#00e6a0] shrink-0" />
              <div className="leading-tight">
                <p>+254 700 123 456</p>
                <p>+254 712 987 654</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 lg:border-l lg:border-[#00d9ff]/30 lg:pl-6">
              <Mail className="w-4 h-4 text-[#00e6a0] shrink-0" />
              <div className="leading-tight">
                <p>info@vidatech.co.ke</p>
                <p>support@vidatech.co.ke</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 lg:border-l lg:border-[#00d9ff]/30 lg:pl-6">
              <MapPin className="w-4 h-4 text-[#00e6a0] shrink-0" />
              <div className="leading-tight">
                <p>Kakamega Town,</p>
                <p>Kenya</p>
              </div>
            </div>
          </div>

          {/* Get in Touch Button */}
          <Link
            href="/contact"
            className="btn-mint px-7 py-3 text-sm shrink-0"
          >
            <span>Get in Touch</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
