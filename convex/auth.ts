import { action } from "./_generated/server";
import { v } from "convex/values";

export const verifyPin = action({
  args: { pin: v.string() },
  handler: async (_ctx, { pin }) => {
    const correctPin = process.env.VAULT_PIN;
    if (!correctPin) throw new Error("VAULT_PIN not configured");
    return pin === correctPin;
  },
});
