"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Home,
  Info,
  LayoutGrid,
  Cloud,
  GraduationCap,
  Mail,
  ChevronDown,
  MessageCircle,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/cn";

export function VidatechLogo({ size = "md" }: { size?: "md" | "lg" }) {
  const isLg = size === "lg";
  return (
    <svg
      viewBox="0 0 80 76"
      fill="none"
      className={isLg ? "w-16 h-16" : "w-11 h-11 shrink-0"}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="vtBlue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#18e2ff" />
          <stop offset="55%" stopColor="#0a8dff" />
          <stop offset="100%" stopColor="#0550c8" />
        </linearGradient>
        <linearGradient id="vtGlow" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00f0ff" />
          <stop offset="100%" stopColor="#35ffae" />
        </linearGradient>
      </defs>
      {/* Orbital ring */}
      <ellipse
        cx="40"
        cy="42"
        rx="34"
        ry="11"
        transform="rotate(-16 40 42)"
        stroke="url(#vtGlow)"
        strokeWidth="2.4"
        opacity="0.9"
      />
      {/* Main V chevron */}
      <path
        d="M12 10 L35 66 L44 66 L68 10 L54 10 L39.5 47 L26 10 Z"
        fill="url(#vtBlue)"
      />
      {/* Inner bright highlight */}
      <path
        d="M26 10 L39.5 47 L54 10 L46 10 L39.5 30 L33 10 Z"
        fill="#4feaff"
        opacity="0.85"
      />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#020b1d]/95 backdrop-blur-md border-b border-cyan-500/20 shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Block */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <VidatechLogo />
          <div className="flex flex-col leading-none">
            <span className="text-2xl sm:text-[28px] font-extrabold tracking-tight leading-none">
              <span className="text-white">VIDA</span>
              <span className="text-[#1ad2ff]">TECH</span>
            </span>
            <span className="text-[10.5px] sm:text-[11px] text-slate-300 tracking-wide mt-1">
              Technology. Innovation. Digital Solutions.
            </span>
          </div>
          <span className="hidden xl:block h-10 w-px bg-cyan-500/35 ml-4" />
        </Link>

        {/* Center Navigation */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          <Link
            href="/"
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all",
              pathname === "/"
                ? "bg-[#1a78f0] text-white shadow-[0_0_18px_rgba(26,120,240,0.5)]"
                : "text-slate-200 hover:text-cyan-300 hover:bg-white/5"
            )}
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </Link>

          <Link
            href="/about"
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
              pathname === "/about"
                ? "bg-[#1a78f0] text-white"
                : "text-slate-200 hover:text-cyan-300 hover:bg-white/5"
            )}
          >
            <span className="w-4 h-4 rounded-full bg-white text-[#020b1d] flex items-center justify-center">
              <Info className="w-3 h-3 stroke-[3]" />
            </span>
            <span>About</span>
          </Link>

          <Link
            href="/services"
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
              pathname === "/services"
                ? "bg-[#1a78f0] text-white"
                : "text-slate-200 hover:text-cyan-300 hover:bg-white/5"
            )}
          >
            <LayoutGrid className="w-4 h-4 text-white" />
            <span>Services</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </Link>

          <Link
            href="/#software-solutions"
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium text-slate-200 hover:text-cyan-300 hover:bg-white/5 transition-colors"
          >
            <Cloud className="w-4 h-4 text-white fill-white" />
            <span>Software</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </Link>

          <Link
            href="/#key-services"
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium text-slate-200 hover:text-cyan-300 hover:bg-white/5 transition-colors"
          >
            <GraduationCap className="w-4 h-4 text-white fill-white" />
            <span>Training</span>
          </Link>

          <Link
            href="/contact"
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
              pathname === "/contact"
                ? "bg-[#1a78f0] text-white"
                : "text-slate-200 hover:text-cyan-300 hover:bg-white/5"
            )}
          >
            <Mail className="w-4 h-4 text-white" />
            <span>Contact</span>
          </Link>
        </nav>

        {/* Right CTA: WhatsApp Us */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href="https://wa.me/254700123456"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#168f4a] hover:bg-[#19a857] border border-[#25d366]/60 text-white text-sm font-semibold shadow-[0_0_16px_rgba(37,211,102,0.3)] transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-white/15" />
            <span>WhatsApp Us</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 rounded-lg text-slate-200 hover:bg-white/10"
          aria-label="Toggle Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden bg-[#030e24] border-t border-cyan-500/20 px-6 py-5 flex flex-col gap-3">
          {[
            { label: "Home", href: "/" },
            { label: "About", href: "/about" },
            { label: "Services", href: "/services" },
            { label: "Software", href: "/#software-solutions" },
            { label: "Training", href: "/#key-services" },
            { label: "Contact", href: "/contact" },
            { label: "Client Vault", href: "/vault" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="py-2 text-sm font-medium text-slate-200 hover:text-cyan-300"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://wa.me/254700123456"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#168f4a] text-white text-sm font-semibold"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      )}
    </header>
  );
}
