import type {
  Book,
  CreateBookInput,
  UpdateBookInput,
  ApiResponse,
} from "@/types/book";

const BASE_URL = "/api/books";

export async function fetchBooks(): Promise<Book[]> {
  const res = await fetch(BASE_URL);
  if (!res.ok) {
    throw new Error("Failed to fetch books");
  }
  const json: ApiResponse<Book[]> = await res.json();
  return json.data;
}

export async function fetchBook(id: string): Promise<Book> {
  const res = await fetch(`${BASE_URL}/${id}`);
  if (!res.ok) {
    throw new Error("Failed to fetch book");
  }
  const json: ApiResponse<Book> = await res.json();
  return json.data;
}

export async function createBookApi(input: CreateBookInput): Promise<Book> {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to create book");
  }

  const json: ApiResponse<Book> = await res.json();
  return json.data;
}

export async function updateBookApi(
  id: string,
  input: UpdateBookInput
): Promise<Book> {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to update book");
  }

  const json: ApiResponse<Book> = await res.json();
  return json.data;
}

export async function deleteBookApi(id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to delete book");
  }
}
