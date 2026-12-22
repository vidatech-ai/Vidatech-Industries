import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  files: defineTable({
    name: v.string(),
    size: v.number(),
    type: v.string(),
    storageId: v.string(),
    folderId: v.optional(v.id("folders")),
    uploadedAt: v.number(),
  }),

  folders: defineTable({
    name: v.string(),
    parentId: v.optional(v.id("folders")),
    createdAt: v.number(),
  }),
});
