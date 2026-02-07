import { z } from "zod";

const CATEGORIES = [
  "fiction",
  "non-fiction",
  "sci-fi",
  "fantasy",
  "mystery",
  "romance",
  "horror",
  "biography",
  "history",
  "science",
  "technology",
  "self-help",
  "children",
] as const;

export const bookSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(200, "Title must be 200 characters or less"),
  description: z
    .string()
    .min(1, "Description is required")
    .max(2000, "Description must be 2000 characters or less"),
  author: z
    .string()
    .min(1, "Author is required")
    .max(100, "Author must be 100 characters or less"),
  category: z.enum(CATEGORIES, {
    message: "Please select a valid category",
  }),
  price: z.coerce
    .number({ message: "Price must be a number" })
    .min(0, "Price must be 0 or greater")
    .max(10000, "Price must be less than $10,000"),
  isbn: z
    .string()
    .min(1, "ISBN is required")
    .regex(
      /^[\d-]{10,17}$/,
      "ISBN must be 10-13 digits, optionally separated by hyphens"
    ),
  publisher: z
    .string()
    .min(1, "Publisher is required")
    .max(200, "Publisher must be 200 characters or less"),
  releaseDate: z
    .string()
    .min(1, "Release date is required")
    .refine((date) => !isNaN(Date.parse(date)), "Invalid date format (use YYYY-MM-DD)"),
  coverImage: z.string().optional(),
});

export type BookFormData = z.infer<typeof bookSchema>;
