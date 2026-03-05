import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

/**
 * Generic empty state component used when a list has no items to show.
 * Accepts a custom icon, title, description and optional action button.
 */
export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-surface-200 bg-surface-50 px-6 py-12 text-center",
        className,
      )}
    >
      {icon && <div className="text-surface-400">{icon}</div>}
      <div className="space-y-1">
        <p className="text-sm font-medium text-surface-700">{title}</p>
        {description && <p className="text-xs text-surface-500">{description}</p>}
      </div>
      {action && <div className="mt-1">{action}</div>}
    </div>
  );
}
