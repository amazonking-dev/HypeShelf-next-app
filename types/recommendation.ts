import { Id } from "convex/values";

/**
 * Recommendation type matching the Convex schema
 */
export type Recommendation = {
  _id: Id<"recommendations">;
  _creationTime: number;
  title: string;
  genre: string;
  link: string;
  blurb: string;
  userId: string;
  userName: string;
  userImageUrl?: string;
  isStaffPick: boolean;
};
