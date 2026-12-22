import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: { parentId: v.optional(v.id("folders")) },
  handler: async (ctx, { parentId }) => {
    return await ctx.db
      .query("folders")
      .filter((q) =>
        parentId
          ? q.eq(q.field("parentId"), parentId)
          : q.eq(q.field("parentId"), undefined)
      )
      .order("asc")
      .collect();
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    parentId: v.optional(v.id("folders")),
  },
  handler: async (ctx, { name, parentId }) => {
    return await ctx.db.insert("folders", {
      name,
      parentId,
      createdAt: Date.now(),
    });
  },
});

export const remove = mutation({
  args: { folderId: v.id("folders") },
  handler: async (ctx, { folderId }) => {
    await ctx.db.delete(folderId);
  },
});
