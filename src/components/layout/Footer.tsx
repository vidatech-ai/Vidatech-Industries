"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#02040a] border-t border-[#00BFFF]/20 py-12 text-center text-[#94a3b8] text-sm">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00BFFF] animate-pulse" />
            <span className="text-[#00BFFF] font-bold tracking-wider uppercase text-sm">vidatech vault</span>
          </div>
          <div className="flex items-center gap-8">
            <Link href="/services" className="hover:text-[#00BFFF] transition-colors">Services</Link>
            <Link href="/about" className="hover:text-[#00BFFF] transition-colors">About</Link>
            <Link href="/contact" className="hover:text-[#00BFFF] transition-colors">Contact</Link>
            <Link href="/vault" className="text-[#00BFFF] font-bold hover:text-[#38BDF8] transition-colors">
              Client Vault
            </Link>
          </div>
        </div>
        <p className="text-[#e2e8f0]">© {new Date().getFullYear()} VIDATECH Digital Solutions. Kakamega, Kenya. All rights reserved.</p>
      </div>
    </footer>
  );
}
