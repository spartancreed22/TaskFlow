import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

/**
 * Base skeleton element — animated shimmer placeholder.
 */
export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-md bg-surface-100",
        "before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/60 before:to-transparent before:animate-shimmer",
        className,
      )}
    />
  );
}

/**
 * Skeleton that mimics a TodoItem row.
 */
export function TodoItemSkeleton() {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-surface-100 bg-white px-4 py-3.5">
      <Skeleton className="h-4 w-4 shrink-0 rounded" />
      <div className="flex flex-1 flex-col gap-1.5">
        <Skeleton className="h-3.5 w-3/4" />
        <Skeleton className="h-3 w-1/4" />
      </div>
      <Skeleton className="h-6 w-16 rounded-full" />
      <Skeleton className="h-7 w-7 rounded-md" />
    </div>
  );
}

/**
 * Renders N skeleton todo rows.
 */
export function TodoListSkeleton({ count = 10 }: { count?: number }) {
  return (
    <div className="flex flex-col gap-2">
      {Array.from({ length: count }).map((_, i) => (
        <TodoItemSkeleton key={i} />
      ))}
    </div>
  );
}
