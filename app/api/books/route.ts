import { NextResponse } from "next/server";
import { getAllBooks, createBook } from "@/data/store";
import { bookSchema } from "@/lib/validations";
import type { ApiResponse, Book } from "@/types/book";

export async function GET() {
  try {
    const books = getAllBooks();
    return NextResponse.json<ApiResponse<Book[]>>({
      data: books,
      message: "Books fetched successfully",
      success: true,
    });
  } catch {
    return NextResponse.json(
      { message: "Failed to fetch books", success: false },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validated = bookSchema.safeParse(body);

    if (!validated.success) {
      return NextResponse.json(
        {
          message: "Validation failed",
          success: false,
          errors: validated.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const book = createBook(validated.data);
    return NextResponse.json<ApiResponse<Book>>(
      { data: book, message: "Book created successfully", success: true },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { message: "Invalid request body", success: false },
      { status: 400 }
    );
  }
}
