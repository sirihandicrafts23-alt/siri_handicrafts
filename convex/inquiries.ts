// convex/inquiries.ts
import { mutation } from "./_generated/server"
import { ConvexError, v } from "convex/values"

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl()
  },
})

export const createInquiry = mutation({
  args: {
    name: v.string(),
    phoneNumber: v.string(),
    address: v.string(),
    queryType: v.union(
      v.literal("product_query"),
      v.literal("general_query"),
      v.literal("complaint")
    ),
    description: v.string(),
    imageStorageIds: v.optional(v.array(v.id("_storage"))),
  },
  handler: async (ctx, args) => {
    if (args.imageStorageIds && args.imageStorageIds.length > 2) {
      throw new ConvexError("Maximum of 2 images allowed")
    }

    const id = await ctx.db.insert("inquiries", {
      name: args.name.trim(),
      phoneNumber: args.phoneNumber.trim(),
      address: args.address.trim(),
      queryType: args.queryType,
      description: args.description.trim(),
      imageStorageIds: args.imageStorageIds,
      status: "new",
    })

    return { status: "submitted" as const, id }
  },
})
