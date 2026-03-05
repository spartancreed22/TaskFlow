"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/Button";

interface TodoFormProps {
  onSubmit: (text: string) => Promise<void>;
}

/**
 * Form for creating a new todo. Handles its own loading/error state locally
 * since it's a self-contained interaction.
 */
export function TodoForm({ onSubmit }: TodoFormProps) {
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || loading) return;

    setLoading(true);
    try {
      await onSubmit(trimmed);
      setValue("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="flex gap-2" onSubmit={handleSubmit}>
      <input
        className="flex-1 rounded-lg border border-surface-200 bg-white px-3 py-2 text-sm text-surface-900 placeholder:text-surface-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100 disabled:opacity-50"
        disabled={loading}
        maxLength={200}
        placeholder="Nueva tarea..."
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <Button disabled={!value.trim()} loading={loading} size="default" type="submit">
        <Plus className="h-4 w-4" />
        Agregar
      </Button>
    </form>
  );
}
