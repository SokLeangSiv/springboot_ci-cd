"use client";

import { useState, useMemo } from "react";
import { useBooks, useDeleteBook } from "@/lib/hooks";
import { BOOK_CATEGORIES, type Book } from "@/types/book";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";
import {
  BookOpen,
  Grid3X3,
  LayoutList,
  Plus,
  Search,
  X,
  Library,
  DollarSign,
  Users,
  Tag,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

import BookForm from "@/components/book-form";
import BookCard from "@/components/book-card";
import BookTable from "@/components/book-table";
import DeleteDialog from "@/components/delete-dialog";
import EmptyState from "@/components/empty-state";
import ThemeToggle from "@/components/theme-toggle";
import {
  BookCardSkeleton,
  BookTableSkeleton,
} from "@/components/loading-skeletons";

type ViewMode = "grid" | "table";

export default function Home() {
  const { data: books, isLoading, error } = useBooks();
  const deleteBookMutation = useDeleteBook();

  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | undefined>(undefined);
  const [deleteTarget, setDeleteTarget] = useState<Book | null>(null);

  // Filtered books
  const filteredBooks = useMemo(() => {
    if (!books) return [];
    return books.filter((book) => {
      const matchesSearch =
        searchQuery === "" ||
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.isbn.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        categoryFilter === "all" || book.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [books, searchQuery, categoryFilter]);

  // Stats
  const stats = useMemo(() => {
    if (!books) return { total: 0, authors: 0, categories: 0, avgPrice: 0 };
    const authors = new Set(books.map((b) => b.author)).size;
    const categories = new Set(books.map((b) => b.category)).size;
    const avgPrice =
      books.length > 0
        ? books.reduce((sum, b) => sum + b.price, 0) / books.length
        : 0;
    return { total: books.length, authors, categories, avgPrice };
  }, [books]);

  function handleEdit(book: Book) {
    setEditingBook(book);
    setSheetOpen(true);
  }

  function handleAdd() {
    setEditingBook(undefined);
    setSheetOpen(true);
  }

  function handleSheetClose() {
    setSheetOpen(false);
    setEditingBook(undefined);
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    try {
      await deleteBookMutation.mutateAsync(deleteTarget.id);
      toast.success(`"${deleteTarget.title}" deleted successfully`);
      setDeleteTarget(null);
    } catch {
      toast.error("Failed to delete book");
    }
  }

  function clearFilters() {
    setSearchQuery("");
    setCategoryFilter("all");
  }

  const hasActiveFilters = searchQuery !== "" || categoryFilter !== "all";

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Library className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight">BookStore</h1>
                <p className="hidden text-xs text-muted-foreground sm:block">
                  Manage your book collection
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                <SheetTrigger asChild>
                  <Button onClick={handleAdd} size="sm" className="gap-2">
                    <Plus className="h-4 w-4" />
                    <span className="hidden sm:inline">Add Book</span>
                  </Button>
                </SheetTrigger>
                <SheetContent className="w-full sm:max-w-lg p-0 pt-8">
                  <BookForm
                    book={editingBook}
                    onSuccess={handleSheetClose}
                  />
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Stats Bar */}
        {!isLoading && books && books.length > 0 && (
          <div className="flex flex-wrap gap-6 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <BookOpen className="h-4 w-4" />
              <span>
                <span className="font-semibold text-foreground">
                  {stats.total}
                </span>{" "}
                books
              </span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>
                <span className="font-semibold text-foreground">
                  {stats.authors}
                </span>{" "}
                authors
              </span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Tag className="h-4 w-4" />
              <span>
                <span className="font-semibold text-foreground">
                  {stats.categories}
                </span>{" "}
                categories
              </span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <DollarSign className="h-4 w-4" />
              <span>
                avg{" "}
                <span className="font-semibold text-foreground">
                  {formatPrice(stats.avgPrice)}
                </span>
              </span>
            </div>
          </div>
        )}

        {/* Search & Filters */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by title, author, or ISBN..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[160px] h-9">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {BOOK_CATEGORIES.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="h-9 text-muted-foreground"
              >
                <X className="mr-1 h-3.5 w-3.5" />
                Clear
              </Button>
            )}
          </div>

          {/* View Toggle */}
          <div className="flex items-center rounded-lg border bg-muted/50 p-0.5">
            <Button
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="sm"
              className="h-8 px-3"
              onClick={() => setViewMode("grid")}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "table" ? "secondary" : "ghost"}
              size="sm"
              className="h-8 px-3"
              onClick={() => setViewMode("table")}
            >
              <LayoutList className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        {error && (
          <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-center text-destructive">
            <p className="font-medium">Failed to load books</p>
            <p className="text-sm mt-1">
              {error instanceof Error ? error.message : "Something went wrong"}
            </p>
          </div>
        )}

        {isLoading && (
          <>
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <BookCardSkeleton key={i} />
                ))}
              </div>
            ) : (
              <BookTableSkeleton />
            )}
          </>
        )}

        {!isLoading && books && filteredBooks.length === 0 && (
          <EmptyState onAdd={handleAdd} hasFilter={hasActiveFilters} />
        )}

        {!isLoading && filteredBooks.length > 0 && (
          <>
            {/* Result count */}
            {hasActiveFilters && (
              <p className="text-sm text-muted-foreground">
                Showing{" "}
                <span className="font-medium text-foreground">
                  {filteredBooks.length}
                </span>{" "}
                of {books?.length} books
              </p>
            )}

            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredBooks.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    onEdit={handleEdit}
                    onDelete={setDeleteTarget}
                  />
                ))}
              </div>
            ) : (
              <BookTable
                books={filteredBooks}
                onEdit={handleEdit}
                onDelete={setDeleteTarget}
              />
            )}
          </>
        )}
      </main>

      {/* Delete Confirmation Dialog */}
      <DeleteDialog
        book={deleteTarget}
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        onConfirm={handleDelete}
        isDeleting={deleteBookMutation.isPending}
      />
    </div>
  );
}
