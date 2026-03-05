import { RefreshCw, WifiOff } from "lucide-react";

import { Button } from "@/components/ui/Button";

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

/**
 * Error state displayed when the API call fails.
 * Provides a clear message and a retry action.
 */
export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-xl border border-red-100 bg-red-50 px-6 py-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
        <WifiOff className="h-5 w-5 text-red-500" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium text-red-700">Ocurrió un error</p>
        <p className="text-xs text-red-500">{message}</p>
      </div>
      <Button size="sm" variant="outline" onClick={onRetry}>
        <RefreshCw className="h-3.5 w-3.5" />
        Reintentar
      </Button>
    </div>
  );
}
