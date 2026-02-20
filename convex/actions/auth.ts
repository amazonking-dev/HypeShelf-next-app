import { action } from "../_generated/server";
import { v } from "convex/values";

/**
 * Note: Convex actions run on the server but don't have direct access to Clerk's auth.
 * The userId should be passed from the client side after verifying authentication.
 * 
 * For role-based access control, we'll handle validation in mutations
 * by receiving the userId and role from the authenticated client.
 */

/**
 * Verify the current user's authentication
 * This receives userId from the client (which should be verified via Clerk middleware)
 */
export const getAuthenticatedUserId = action({
  args: {
    userId: v.string(),
  },
  handler: async (ctx, args) => {
    if (!args.userId) {
      throw new Error("Unauthorized");
    }

    return args.userId;
  },
});
