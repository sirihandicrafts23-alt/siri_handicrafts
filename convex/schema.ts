import { defineSchema, defineTable } from "convex/server"
import { authTables } from "@convex-dev/auth/server"
import { v } from "convex/values"
import { email } from "zod"

export default defineSchema({
  ...authTables,
  users: defineTable({
    name: v.string(),
    email: v.string(),
    phoneNumber: v.number(),
  }).index("email", ["email"]),
  subscribers: defineTable({
    name: v.string(),
    email: v.string(),
  }).index("email", ["email"]),
  inquiries: defineTable({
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
    status: v.optional(v.string()),
  }).index("by_query_type", ["queryType"]),
})
