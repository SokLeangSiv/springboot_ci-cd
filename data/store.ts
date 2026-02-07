import { Book, BookCategory } from "@/types/book";
import { randomUUID } from "crypto";

// Use globalThis to persist data across HMR in development
const globalForStore = globalThis as unknown as {
  bookStore: Map<string, Book> | undefined;
  seeded: boolean | undefined;
};

const books: Map<string, Book> = globalForStore.bookStore ?? new Map<string, Book>();
globalForStore.bookStore = books;

// Seed with sample data (only once)
if (!globalForStore.seeded) {
  const seedBooks: Omit<Book, "id" | "createdAt" | "updatedAt">[] = [
    {
      title: "The Great Gatsby",
      description:
        "Set in the Jazz Age on Long Island, the novel depicts narrator Nick Carraway's interactions with mysterious millionaire Jay Gatsby and Gatsby's obsession to reunite with his former lover, Daisy Buchanan.",
      author: "F. Scott Fitzgerald",
      category: "fiction" as BookCategory,
      price: 12.99,
      isbn: "978-0743273565",
      publisher: "Scribner",
      releaseDate: "1925-04-10",
    },
    {
      title: "Dune",
      description:
        "Set on the desert planet Arrakis, Dune is the story of Paul Atreides, who would become the mysterious man known as Muad'Dib. He would avenge the traitorous plot against his noble family and bring to fruition humankind's most ancient and unattainable dream.",
      author: "Frank Herbert",
      category: "sci-fi" as BookCategory,
      price: 16.99,
      isbn: "978-0441013593",
      publisher: "Ace",
      releaseDate: "1965-08-01",
    },
    {
      title: "Sapiens: A Brief History of Humankind",
      description:
        "From a renowned historian comes a groundbreaking narrative of humanity's creation and evolution that explores the ways in which biology and history have defined us and enhanced our understanding of what it means to be human.",
      author: "Yuval Noah Harari",
      category: "history" as BookCategory,
      price: 18.99,
      isbn: "978-0062316097",
      publisher: "Harper Perennial",
      releaseDate: "2015-02-10",
    },
    {
      title: "The Hobbit",
      description:
        "Bilbo Baggins is a hobbit who enjoys a comfortable, unambitious life, rarely traveling any farther than his pantry or cellar. But his contentment is disturbed when Gandalf the wizard and a company of dwarves arrive on his doorstep.",
      author: "J.R.R. Tolkien",
      category: "fantasy" as BookCategory,
      price: 14.99,
      isbn: "978-0547928227",
      publisher: "Mariner Books",
      releaseDate: "1937-09-21",
    },
    {
      title: "Atomic Habits",
      description:
        "No matter your goals, Atomic Habits offers a proven framework for improving every day. James Clear reveals practical strategies that will teach you exactly how to form good habits, break bad ones, and master the tiny behaviors that lead to remarkable results.",
      author: "James Clear",
      category: "self-help" as BookCategory,
      price: 11.98,
      isbn: "978-0735211292",
      publisher: "Avery",
      releaseDate: "2018-10-16",
    },
    {
      title: "The Girl with the Dragon Tattoo",
      description:
        "Harriet Vanger, a scion of one of Sweden's wealthiest families, disappeared over forty years ago. All these years later, her aged uncle continues to seek the truth. He hires Mikael Blomkvist, a crusading journalist, and Lisbeth Salander, a fierce young hacker, to investigate.",
      author: "Stieg Larsson",
      category: "mystery" as BookCategory,
      price: 9.99,
      isbn: "978-0307454546",
      publisher: "Vintage Crime",
      releaseDate: "2008-09-16",
    },
  ];

  seedBooks.forEach((book) => {
    const id = randomUUID();
    const now = new Date().toISOString();
    books.set(id, { ...book, id, createdAt: now, updatedAt: now });
  });

  globalForStore.seeded = true;
}

export function getAllBooks(): Book[] {
  return Array.from(books.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getBookById(id: string): Book | undefined {
  return books.get(id);
}

export function createBook(
  input: Omit<Book, "id" | "createdAt" | "updatedAt">
): Book {
  const id = randomUUID();
  const now = new Date().toISOString();
  const book: Book = { ...input, id, createdAt: now, updatedAt: now };
  books.set(id, book);
  return book;
}

export function updateBook(
  id: string,
  input: Partial<Omit<Book, "id" | "createdAt" | "updatedAt">>
): Book | null {
  const existing = books.get(id);
  if (!existing) return null;
  const updated: Book = {
    ...existing,
    ...input,
    updatedAt: new Date().toISOString(),
  };
  books.set(id, updated);
  return updated;
}

export function deleteBook(id: string): boolean {
  return books.delete(id);
}
