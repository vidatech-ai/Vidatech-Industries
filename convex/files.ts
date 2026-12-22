import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: { folderId: v.optional(v.id("folders")) },
  handler: async (ctx, { folderId }) => {
    const files = await ctx.db
      .query("files")
      .filter((q) =>
        folderId
          ? q.eq(q.field("folderId"), folderId)
          : q.eq(q.field("folderId"), undefined)
      )
      .order("desc")
      .collect();

    return await Promise.all(
      files.map(async (file) => ({
        ...file,
        url: await ctx.storage.getUrl(file.storageId),
      }))
    );
  },
});

export const save = mutation({
  args: {
    name: v.string(),
    size: v.number(),
    type: v.string(),
    storageId: v.string(),
    folderId: v.optional(v.id("folders")),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("files", {
      ...args,
      uploadedAt: Date.now(),
    });
  },
});

export const remove = mutation({
  args: { fileId: v.id("files"), storageId: v.string() },
  handler: async (ctx, { fileId, storageId }) => {
    await ctx.storage.delete(storageId);
    await ctx.db.delete(fileId);
  },
});

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});
