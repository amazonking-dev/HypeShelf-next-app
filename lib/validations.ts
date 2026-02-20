import { z } from "zod";

/**
 * Validation schema for creating a recommendation
 */
export const createRecommendationSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(200, "Title must be less than 200 characters"),
  genre: z
    .string()
    .min(1, "Genre is required")
    .max(50, "Genre must be less than 50 characters"),
  link: z
    .string()
    .url("Must be a valid URL")
    .max(500, "Link must be less than 500 characters"),
  blurb: z
    .string()
    .min(10, "Blurb must be at least 10 characters")
    .max(500, "Blurb must be less than 500 characters"),
});

export type CreateRecommendationInput = z.infer<
  typeof createRecommendationSchema
>;

/**
 * Available genres for recommendations
 */
export const GENRES = [
  "action",
  "adventure",
  "comedy",
  "drama",
  "horror",
  "romance",
  "sci-fi",
  "thriller",
  "documentary",
  "animation",
  "fantasy",
  "mystery",
  "other",
] as const;

export type Genre = (typeof GENRES)[number];
