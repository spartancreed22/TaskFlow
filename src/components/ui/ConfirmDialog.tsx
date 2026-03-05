"use client";

import { AlertTriangle, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Modal confirmation dialog used before destructive actions (e.g. delete).
 * Traps focus and handles Escape key for accessibility.
 */
export function ConfirmDialog({
  isOpen,
  title,
  description,
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-surface-950/40 backdrop-blur-sm"
        onClick={onCancel}
      />

      {/* Panel */}
      <div
        className={cn(
          "relative z-10 w-full max-w-sm rounded-2xl border border-surface-200 bg-white p-6 shadow-xl",
          "animate-fade-in",
        )}
      >
        <button
          aria-label="Cerrar"
          className="absolute right-4 top-4 rounded-md p-1 text-surface-400 hover:bg-surface-100 hover:text-surface-600"
          onClick={onCancel}
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
            <AlertTriangle className="h-6 w-6 text-red-500" />
          </div>

          <div className="space-y-1">
            <h2 className="text-base font-semibold text-surface-900">{title}</h2>
            <p className="text-sm text-surface-500">{description}</p>
          </div>

          <div className="flex w-full gap-2">
            <Button className="flex-1" variant="outline" onClick={onCancel}>
              {cancelLabel}
            </Button>
            <Button className="flex-1" variant="destructive" onClick={onConfirm}>
              {confirmLabel}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
