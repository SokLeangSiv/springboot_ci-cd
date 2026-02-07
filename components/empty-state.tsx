"use client";

import { BookOpen, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  onAdd: () => void;
  hasFilter?: boolean;
}

export default function EmptyState({ onAdd, hasFilter }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted mb-6">
        <BookOpen className="h-10 w-10 text-muted-foreground/50" />
      </div>
      {hasFilter ? (
        <>
          <h3 className="text-lg font-semibold mb-2">No books found</h3>
          <p className="text-muted-foreground max-w-sm mb-6">
            No books match your current search or filter criteria. Try adjusting
            your filters.
          </p>
        </>
      ) : (
        <>
          <h3 className="text-lg font-semibold mb-2">
            Your bookstore is empty
          </h3>
          <p className="text-muted-foreground max-w-sm mb-6">
            Get started by adding your first book. You can add books with
            details like title, author, price, and cover image.
          </p>
          <Button onClick={onAdd}>
            <Plus className="mr-2 h-4 w-4" />
            Add Your First Book
          </Button>
        </>
      )}
    </div>
  );
}
