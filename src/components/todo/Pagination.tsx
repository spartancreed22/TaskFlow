"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { TODOS_LIMIT } from "@/lib/api";
import type { PaginationState } from "@/types/todo";

interface PaginationProps {
  pagination: PaginationState;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

/**
 * Pagination controls: previous / next buttons + current page indicator.
 */
export function Pagination({ pagination, onPageChange, disabled = false }: PaginationProps) {
  const { page, total } = pagination;
  const totalPages = Math.ceil(total / TODOS_LIMIT);
  const hasPrev = page > 0;
  const hasNext = page < totalPages - 1;

  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between">
      <Button
        aria-label="Página anterior"
        disabled={!hasPrev || disabled}
        variant="outline"
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeft className="h-4 w-4" />
        Anterior
      </Button>

      <span className="text-xs text-surface-500">
        Página <span className="font-semibold text-surface-700">{page + 1}</span> de{" "}
        <span className="font-semibold text-surface-700">{totalPages}</span>
      </span>

      <Button
        aria-label="Página siguiente"
        disabled={!hasNext || disabled}
        variant="outline"
        onClick={() => onPageChange(page + 1)}
      >
        Siguiente
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
