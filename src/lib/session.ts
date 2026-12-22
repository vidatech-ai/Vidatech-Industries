import { VAULT_SESSION_DURATION_MS } from "./constants";

let sessionExpiry: number | null = null;

export function setSession(): void {
  sessionExpiry = Date.now() + VAULT_SESSION_DURATION_MS;
}

export function isSessionValid(): boolean {
  if (!sessionExpiry) return false;
  return Date.now() < sessionExpiry;
}

export function clearSession(): void {
  sessionExpiry = null;
}
