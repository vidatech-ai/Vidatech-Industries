import { useState, useCallback } from "react";
import { useAction } from "convex/react";
import { api } from "../../convex/_generated/api";
import { setSession, isSessionValid, clearSession } from "@/lib/session";

export function useVaultSession() {
  const [authenticated, setAuthenticated] = useState(() => isSessionValid());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const verifyPin = useAction(api.auth.verifyPin);

  const login = useCallback(async (pin: string) => {
    setLoading(true);
    setError(null);
    try {
      const valid = await verifyPin({ pin });
      if (valid) {
        setSession();
        setAuthenticated(true);
      } else {
        setError("Incorrect PIN. Try again.");
      }
    } catch {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [verifyPin]);

  const logout = useCallback(() => {
    clearSession();
    setAuthenticated(false);
  }, []);

  return { authenticated, login, logout, loading, error };
}
