import { mutation } from "../_generated/server";
import { v } from "convex/values";

/**
 * Create a new recommendation
 */
export const createRecommendation = mutation({
  args: {
    title: v.string(),
    genre: v.string(),
    link: v.string(),
    blurb: v.string(),
    userId: v.string(),
    userName: v.string(),
    userImageUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Create the recommendation
    const recommendationId = await ctx.db.insert("recommendations", {
      title: args.title,
      genre: args.genre,
      link: args.link,
      blurb: args.blurb,
      userId: args.userId,
      userName: args.userName,
      userImageUrl: args.userImageUrl,
      isStaffPick: false,
    });

    return recommendationId;
  },
});

/**
 * Delete a recommendation
 * Note: Role-based access control should be handled in the action layer
 */
export const deleteRecommendation = mutation({
  args: {
    id: v.id("recommendations"),
  },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

/**
 * Toggle staff pick status (admin only)
 */
export const toggleStaffPick = mutation({
  args: {
    id: v.id("recommendations"),
  },
  handler: async (ctx, args) => {
    const recommendation = await ctx.db.get(args.id);
    
    if (!recommendation) {
      throw new Error("Recommendation not found");
    }

    await ctx.db.patch(args.id, {
      isStaffPick: !recommendation.isStaffPick,
    });
  },
});
