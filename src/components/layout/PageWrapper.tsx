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
    <main className={cn("min-h-screen bg-[#05070A] text-white", className)}>
      <div className={cn(fullWidth ? "w-full" : "max-w-6xl mx-auto px-6 sm:px-8 lg:px-12")}>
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
    <div className="text-center mb-16">
      {label && (
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00BFFF]/10 border border-[#00BFFF]/30 text-[#00BFFF] text-xs font-bold tracking-wider uppercase mb-4">
          {label}
        </span>
      )}
      <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#00BFFF] to-[#7C3AED]">
        {title}
      </h2>
      {desc && (
        <p className="text-lg text-[#8B96A5] max-w-2xl mx-auto leading-relaxed">{desc}</p>
      )}
    </div>
  );
}

export function SectionSpacer({ className }: { className?: string }) {
  return <div className={cn("my-20", className)} />;
}

export function SectionLink({ children, href, className }: { children: React.ReactNode; href: string; className?: string }) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2 text-[#00BFFF] font-bold hover:text-[#4fc3ff] hover:underline transition-colors", className)}>
      {children}
    </Link>
  );
}

export function FooterLink({ children, href, className }: { children: React.ReactNode; href: string; className?: string }) {
  return (
    <Link href={href} className={cn("text-[#8B96A5] hover:text-[#00BFFF] transition-colors text-sm", className)}>
      {children}
    </Link>
  );
}
