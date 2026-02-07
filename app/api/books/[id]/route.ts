import { NextResponse } from "next/server";
import { getBookById, updateBook, deleteBook } from "@/data/store";
import { bookSchema } from "@/lib/validations";
import type { ApiResponse, Book } from "@/types/book";

type RouteParams = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const book = getBookById(id);

    if (!book) {
      return NextResponse.json(
        { message: "Book not found", success: false },
        { status: 404 }
      );
    }

    return NextResponse.json<ApiResponse<Book>>({
      data: book,
      message: "Book fetched successfully",
      success: true,
    });
  } catch {
    return NextResponse.json(
      { message: "Failed to fetch book", success: false },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const body = await request.json();
    const validated = bookSchema.partial().safeParse(body);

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

    const book = updateBook(id, validated.data);

    if (!book) {
      return NextResponse.json(
        { message: "Book not found", success: false },
        { status: 404 }
      );
    }

    return NextResponse.json<ApiResponse<Book>>({
      data: book,
      message: "Book updated successfully",
      success: true,
    });
  } catch {
    return NextResponse.json(
      { message: "Invalid request body", success: false },
      { status: 400 }
    );
  }
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const deleted = deleteBook(id);

    if (!deleted) {
      return NextResponse.json(
        { message: "Book not found", success: false },
        { status: 404 }
      );
    }

    return NextResponse.json<ApiResponse<null>>({
      data: null,
      message: "Book deleted successfully",
      success: true,
    });
  } catch {
    return NextResponse.json(
      { message: "Failed to delete book", success: false },
      { status: 500 }
    );
  }
}
