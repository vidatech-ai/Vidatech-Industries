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
    <div className="flex min-h-screen items-center justify-center bg-[#05070A] px-6">
      <div className="w-full max-w-md p-8 rounded-2xl border border-[#0B1017]/80 bg-[#0B1017]/60 backdrop-blur-lg shadow-2xl">
        <div className="flex items-center justify-center mb-6">
          <div className="w-12 h-12 rounded-full bg-[#00BFFF]/10 flex items-center justify-center text-[#00BFFF]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white text-center mb-2">Vidatech Vault</h2>
        <p className="text-[#8B96A5] text-sm text-center mb-8">
          Enter your PIN to access your secure file storage.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm text-[#8B96A5] font-medium">Vault PIN</label>
            <input
              type="password"
              inputMode="numeric"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Enter PIN"
              disabled={loading}
              autoFocus
              className="w-full bg-[#020B1D] border border-[#0B1017] rounded-xl px-4 py-3 text-white placeholder-[#4B5563] focus:outline-none focus:ring-2 focus:ring-[#00BFFF] transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#00BFFF] text-[#05070A] font-bold hover:bg-[#33ccff] disabled:opacity-50 transition-colors"
          >
            {loading ? "Checking…" : "Unlock Vault"}
          </button>
        </form>

        {error && (
          <div className="mt-4 p-3 rounded-lg bg-red-900/20 border border-red-900/40 text-red-400 text-sm">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}
