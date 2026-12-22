import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#010714] border-t border-cyan-500/20 py-4 text-center text-xs text-slate-400">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>© {new Date().getFullYear()} VIDATECH Digital Solutions. Kakamega, Kenya. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Link href="/services" className="hover:text-cyan-300 transition-colors">Services</Link>
          <Link href="/about" className="hover:text-cyan-300 transition-colors">About</Link>
          <Link href="/contact" className="hover:text-cyan-300 transition-colors">Contact</Link>
          <Link href="/vault" className="text-cyan-400 hover:text-cyan-300 transition-colors">Client Vault</Link>
        </div>
      </div>
    </footer>
  );
}
