"use client";

import { useState } from "react";
import { verifyPinHash } from "@/lib/vaultStore";

// SHA-256 hash of the vault PIN. The plain PIN is never stored in code.
const PIN_HASH = "4b231537da4ed7aa4547f7871414f232bb87d3c7f10e2f2a12abbe3d0c8791f8";

export interface VaultLoginProps {
  onLogin: () => void;
}

export function VaultLogin({ onLogin }: VaultLoginProps) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const ok = await verifyPinHash(pin, PIN_HASH);
      if (ok) {
        onLogin();
      } else {
        setError("Incorrect PIN. Try again.");
      }
    } catch {
      setError("Could not verify PIN. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#030712] px-6 sm:px-8">
      <div className="w-full max-w-md p-8 sm:p-12 rounded-3xl bg-[#0b132b] border border-cyan-500/20 shadow-2xl backdrop-blur-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,191,255,0.06)_0%,transparent_70%)] pointer-events-none" />
        <div className="relative z-10 flex items-center justify-center mb-6">
          <div className="w-14 h-14 rounded-full bg-[#00BFFF]/15 flex items-center justify-center text-[#00BFFF] shadow-[0_0_30px_rgba(0,191,255,0.2)]">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
        </div>

        <h2 className="text-3xl font-extrabold text-white text-center mb-2 tracking-tight">Vidatech Vault</h2>
        <p className="text-slate-300 text-sm text-center mb-10">
          Enter your PIN to access your secure file storage.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex flex-col gap-2">
            <label className="text-sm text-slate-400 font-medium">Vault PIN</label>
            <input
              type="password"
              inputMode="numeric"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Enter PIN"
              disabled={loading}
              autoFocus
              className="w-full bg-[#020B1D] border border-slate-700 rounded-xl px-5 py-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#00BFFF] focus:border-transparent transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-[#00BFFF] to-[#0088ff] text-[#030712] font-bold shadow-[0_0_25px_rgba(0,191,255,0.4)] hover:scale-[1.02] disabled:opacity-50 transition-all duration-300"
          >
            {loading ? "Checking…" : "Unlock Vault"}
          </button>
        </form>

        {error && (
          <div className="mt-4 p-4 rounded-xl bg-red-900/15 border border-red-500/30 text-red-400 text-sm font-medium">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}
