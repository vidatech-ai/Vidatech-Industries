"use client";

import { useState } from "react";
import { useAction } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Lock, Key, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export interface VaultLoginProps {
  onLogin: () => void;
}

export function VaultLogin({ onLogin }: VaultLoginProps) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const verifyPin = useAction(api.auth.verifyPin);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const ok = await verifyPin({ pin });
      if (ok) {
        onLogin();
      } else {
        setError("Incorrect PIN. Try again.");
      }
    } catch {
      setError("Vault not configured. Contact the administrator.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#05070A]">
      <div className="w-full max-w-md p-8 rounded-2xl border border-[#0B1017]/80 bg-[#0B1017]/60 backdrop-blur-lg shadow-2xl">
        <div className="flex items-center justify-center mb-6">
          <div className="w-12 h-12 rounded-full bg-[#00BFFF]/10 flex items-center justify-center text-[#00BFFF] font-bold text-xl">
            <Lock className="w-6 h-6" />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white text-center mb-2">Vidatech Vault</h2>
        <p className="text-[#8B96A5] text-sm text-center mb-8">
          Enter your PIN to access your secure cloud storage.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Vault PIN"
            type="password"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="••••••"
            error={error || undefined}
            disabled={loading}
          />
          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={loading}
            className="w-full"
          >
            <Key className="w-4 h-4 mr-2" /> Unlock Vault
          </Button>
        </form>

        {error && (
          <div className="mt-4 p-3 rounded-lg bg-[#7C1D1D]/20 border border-[#7C1D1D]/40 text-red-400 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        )}
      </div>
    </div>
  );
}
