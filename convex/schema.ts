import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  recommendations: defineTable({
    title: v.string(),
    genre: v.string(),
    link: v.string(),
    blurb: v.string(),
    userId: v.string(), // Clerk user ID
    userName: v.string(),
    userImageUrl: v.optional(v.string()),
    isStaffPick: v.boolean(),
  })
    .index("by_user", ["userId"])
    .index("by_genre", ["genre"])
    .index("by_staff_pick", ["isStaffPick"])
    .index("by_creation_time", ["_creationTime"]),
});
