"use client";

import { cn } from "@/lib/utils";
import type { FilterStatus } from "@/types/todo";

interface FilterBarProps {
  active: FilterStatus;
  counts: { all: number; completed: number; pending: number };
  onChange: (filter: FilterStatus) => void;
}

const FILTERS: { value: FilterStatus; label: string }[] = [
  { value: "all", label: "Todas" },
  { value: "completed", label: "Completadas" },
  { value: "pending", label: "Pendientes" },
];

/**
 * Tab-style filter bar for filtering todos by status.
 * All filtering is done locally — no API calls triggered.
 */
export function FilterBar({ active, counts, onChange }: FilterBarProps) {
  const countMap: Record<FilterStatus, number> = {
    all: counts.all,
    completed: counts.completed,
    pending: counts.pending,
  };

  return (
    <div
      aria-label="Filtrar tareas"
      className="flex rounded-lg border border-surface-200 bg-surface-50 p-1"
      role="tablist"
    >
      {FILTERS.map(({ value, label }) => (
        <button
          key={value}
          aria-selected={active === value}
          className={cn(
            "flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all",
            active === value
              ? "bg-white text-surface-900 shadow-sm ring-1 ring-surface-200"
              : "text-surface-500 hover:text-surface-700",
          )}
          role="tab"
          onClick={() => onChange(value)}
        >
          {label}
          <span
            className={cn(
              "rounded-full px-1.5 py-0.5 text-[10px] tabular-nums",
              active === value
                ? "bg-brand-100 text-brand-700"
                : "bg-surface-200 text-surface-500",
            )}
          >
            {countMap[value]}
          </span>
        </button>
      ))}
    </div>
  );
}
