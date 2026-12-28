"use client";

import Link from "next/link";
import { cn } from "@/lib/cn";

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
  fullWidth?: boolean;
}

export function PageWrapper({ children, className, fullWidth = false }: PageWrapperProps) {
  return (
    <main className={cn("min-h-screen bg-[#02040a] text-white pt-24 pb-20", className)}>
      <div className={cn(fullWidth ? "w-full" : "max-w-7xl mx-auto px-6 sm:px-8 lg:px-12")}>
        {children}
      </div>
    </main>
  );
}

export function SectionTitle({
  label,
  title,
  desc,
}: { label?: string; title: string; desc?: string }) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-16">
      {label && (
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00BFFF]/15 border border-[#00BFFF]/50 text-[#00BFFF] text-xs font-bold tracking-wider uppercase mb-4 shadow-[0_0_20px_rgba(0,191,255,0.3)]">
          {label}
        </span>
      )}
      <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#00BFFF] via-[#38BDF8] to-[#A855F7] leading-tight">
        {title}
      </h1>
      {desc && (
        <p className="text-lg text-[#e2e8f0] max-w-2xl mx-auto leading-relaxed">{desc}</p>
      )}
    </div>
  );
}

export function SectionSpacer({ className }: { className?: string }) {
  return <div className={cn("my-16 sm:my-24", className)} />;
}

export function SectionLink({ children, href, className }: { children: React.ReactNode; href: string; className?: string }) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2 text-[#00BFFF] font-bold hover:text-[#38BDF8] hover:underline transition-colors", className)}>
      {children}
    </Link>
  );
}

export function FooterLink({ children, href, className }: { children: React.ReactNode; href: string; className?: string }) {
  return (
    <Link href={href} className={cn("text-[#94a3b8] hover:text-[#00BFFF] transition-colors text-sm font-medium", className)}>
      {children}
    </Link>
  );
}
