"use client";

import type { Book } from "@/types/book";
import { CATEGORY_COLORS, BOOK_CATEGORIES } from "@/types/book";
import { formatPrice, formatDate, cn } from "@/lib/utils";
import { Edit2, Trash2, BookOpen } from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface BookTableProps {
  books: Book[];
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
}

export default function BookTable({ books, onEdit, onDelete }: BookTableProps) {
  if (books.length === 0) return null;

  return (
    <div className="rounded-lg border border-border/50 bg-card">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-[60px]">Cover</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Author</TableHead>
            <TableHead>Category</TableHead>
            <TableHead className="text-right">Price</TableHead>
            <TableHead>ISBN</TableHead>
            <TableHead>Released</TableHead>
            <TableHead className="text-right w-[100px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {books.map((book) => {
            const categoryLabel =
              BOOK_CATEGORIES.find((c) => c.value === book.category)?.label ??
              book.category;

            return (
              <TableRow key={book.id} className="group">
                <TableCell>
                  <div className="h-12 w-9 overflow-hidden rounded bg-muted">
                    {book.coverImage ? (
                      <img
                        src={book.coverImage}
                        alt={book.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <BookOpen className="h-4 w-4 text-muted-foreground/40" />
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <span className="font-medium line-clamp-1 cursor-default max-w-[200px] block">
                          {book.title}
                        </span>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-xs">{book.title}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {book.author}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-[11px] font-medium border-0",
                      CATEGORY_COLORS[book.category]
                    )}
                  >
                    {categoryLabel}
                  </Badge>
                </TableCell>
                <TableCell className="text-right font-medium">
                  {formatPrice(book.price)}
                </TableCell>
                <TableCell className="text-muted-foreground text-sm font-mono">
                  {book.isbn}
                </TableCell>
                <TableCell className="text-muted-foreground text-sm">
                  {formatDate(book.releaseDate)}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => onEdit(book)}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() => onDelete(book)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
