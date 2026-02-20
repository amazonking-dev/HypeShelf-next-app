import { ConvexReactClient } from "convex/react";

// This will be set from environment variables
const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;

// Create client only if URL is provided (for development without Convex)
export const convex = convexUrl
  ? new ConvexReactClient(convexUrl)
  : null;
