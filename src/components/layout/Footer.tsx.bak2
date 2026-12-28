"use client";

import Link from "next/link";
import { FooterLink } from "@/components/layout/PageWrapper";

export function Footer() {
  return (
    <footer className="bg-[#010714] border-t border-cyan-500/20 py-12 text-center text-[#8B96A5] text-sm">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00BFFF] animate-pulse" />
            <span className="text-[#00BFFF] font-bold tracking-wider uppercase text-sm">vidatech vault</span>
          </div>
          <div className="flex items-center gap-6">
            <FooterLink href="/services">Services</FooterLink>
            <FooterLink href="/about">About</FooterLink>
            <FooterLink href="/contact">Contact</FooterLink>
            <FooterLink href="/vault" className="text-[#00BFFF] hover:text-[#4fc3ff] font-bold">
              Client Vault
            </FooterLink>
          </div>
        </div>
        <p>© {new Date().getFullYear()} VIDATECH Digital Solutions. Kakamega, Kenya. All rights reserved.</p>
      </div>
    </footer>
  );
}
