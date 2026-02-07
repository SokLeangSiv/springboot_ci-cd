export type BookCategory =
  | "fiction"
  | "non-fiction"
  | "sci-fi"
  | "fantasy"
  | "mystery"
  | "romance"
  | "horror"
  | "biography"
  | "history"
  | "science"
  | "technology"
  | "self-help"
  | "children";

export interface Book {
  id: string;
  title: string;
  description: string;
  author: string;
  category: BookCategory;
  price: number;
  isbn: string;
  publisher: string;
  releaseDate: string;
  coverImage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBookInput {
  title: string;
  description: string;
  author: string;
  category: BookCategory;
  price: number;
  isbn: string;
  publisher: string;
  releaseDate: string;
  coverImage?: string;
}

export interface UpdateBookInput extends Partial<CreateBookInput> {}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface ApiError {
  message: string;
  success: false;
  errors?: Record<string, string[]>;
}

export const BOOK_CATEGORIES: { value: BookCategory; label: string }[] = [
  { value: "fiction", label: "Fiction" },
  { value: "non-fiction", label: "Non-Fiction" },
  { value: "sci-fi", label: "Sci-Fi" },
  { value: "fantasy", label: "Fantasy" },
  { value: "mystery", label: "Mystery" },
  { value: "romance", label: "Romance" },
  { value: "horror", label: "Horror" },
  { value: "biography", label: "Biography" },
  { value: "history", label: "History" },
  { value: "science", label: "Science" },
  { value: "technology", label: "Technology" },
  { value: "self-help", label: "Self-Help" },
  { value: "children", label: "Children" },
];

export const CATEGORY_COLORS: Record<BookCategory, string> = {
  fiction: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  "non-fiction": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  "sci-fi": "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  fantasy: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
  mystery: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300",
  romance: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300",
  horror: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  biography: "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300",
  history: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
  science: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-300",
  technology: "bg-violet-100 text-violet-800 dark:bg-violet-900 dark:text-violet-300",
  "self-help": "bg-lime-100 text-lime-800 dark:bg-lime-900 dark:text-lime-300",
  children: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
};
