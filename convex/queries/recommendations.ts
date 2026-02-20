import { query } from "../_generated/server";
import { v } from "convex/values";

/**
 * Get the latest recommendations (for public page)
 * @param limit - Maximum number of recommendations to return
 */
export const getLatestRecommendations = query({
  args: {
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 10;
    
    return await ctx.db
      .query("recommendations")
      .order("desc")
      .take(limit);
  },
});

/**
 * Get all recommendations (for authenticated dashboard)
 */
export const getAllRecommendations = query({
  handler: async (ctx) => {
    return await ctx.db
      .query("recommendations")
      .order("desc")
      .collect();
  },
});

/**
 * Get recommendations filtered by genre
 */
export const getRecommendationsByGenre = query({
  args: {
    genre: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("recommendations")
      .withIndex("by_genre", (q) => q.eq("genre", args.genre))
      .order("desc")
      .collect();
  },
});

/**
 * Get staff picks
 */
export const getStaffPicks = query({
  handler: async (ctx) => {
    return await ctx.db
      .query("recommendations")
      .withIndex("by_staff_pick", (q) => q.eq("isStaffPick", true))
      .order("desc")
      .collect();
  },
});
