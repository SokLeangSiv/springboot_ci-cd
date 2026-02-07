"use client";

import type { Book } from "@/types/book";
import { CATEGORY_COLORS, BOOK_CATEGORIES } from "@/types/book";
import { formatPrice, formatDate, cn } from "@/lib/utils";
import {
  BookOpen,
  Calendar,
  DollarSign,
  Edit2,
  MoreHorizontal,
  Trash2,
  User,
  Building2,
  Hash,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface BookCardProps {
  book: Book;
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
}

export default function BookCard({ book, onEdit, onDelete }: BookCardProps) {
  const categoryLabel =
    BOOK_CATEGORIES.find((c) => c.value === book.category)?.label ??
    book.category;

  return (
    <Card className="group relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-border/50">
      {/* Action Menu */}
      <div className="absolute right-3 top-3 z-10 opacity-0 transition-opacity group-hover:opacity-100">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="secondary"
              size="icon"
              className="h-8 w-8 shadow-sm"
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(book)}>
              <Edit2 className="mr-2 h-4 w-4" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => onDelete(book)}
              className="text-destructive focus:text-destructive"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Cover Image */}
      <div className="relative h-52 overflow-hidden bg-gradient-to-br from-muted to-muted/50">
        {book.coverImage ? (
          <img
            src={book.coverImage}
            alt={book.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <BookOpen className="h-16 w-16 text-muted-foreground/30" />
          </div>
        )}
        {/* Price Badge */}
        <div className="absolute bottom-3 left-3">
          <Badge
            variant="secondary"
            className="bg-background/90 backdrop-blur-sm font-semibold text-sm shadow-sm"
          >
            <DollarSign className="mr-0.5 h-3.5 w-3.5" />
            {formatPrice(book.price).replace("$", "")}
          </Badge>
        </div>
      </div>

      <CardContent className="p-4 space-y-3">
        {/* Category Badge */}
        <Badge
          variant="outline"
          className={cn(
            "text-[11px] font-medium border-0",
            CATEGORY_COLORS[book.category]
          )}
        >
          {categoryLabel}
        </Badge>

        {/* Title */}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <h3 className="font-semibold text-base leading-tight line-clamp-2 cursor-default">
                {book.title}
              </h3>
            </TooltipTrigger>
            <TooltipContent>
              <p className="max-w-xs">{book.title}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        {/* Author */}
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <User className="h-3.5 w-3.5" />
          <span className="truncate">{book.author}</span>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground/80 line-clamp-2 leading-relaxed">
          {book.description}
        </p>

        {/* Meta Info */}
        <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs text-muted-foreground/70">
          <div className="flex items-center gap-1">
            <Building2 className="h-3 w-3" />
            <span className="truncate max-w-[100px]">{book.publisher}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span>{formatDate(book.releaseDate)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Hash className="h-3 w-3" />
            <span className="truncate max-w-[100px]">{book.isbn}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
