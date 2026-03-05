"use client";

import { Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { Todo } from "@/types/todo";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
  isLocal?: boolean;
}

/**
 * Renders a single todo row with toggle checkbox, status badge, and delete button.
 * isLocal flag indicates this todo was created in the current session (not persisted).
 */
export function TodoItem({ todo, onToggle, onDelete, isLocal = false }: TodoItemProps) {
  return (
    <div
      className={cn(
        "group flex items-center gap-3 rounded-xl border bg-white px-4 py-3.5 transition-shadow hover:shadow-sm",
        todo.completed ? "border-surface-100" : "border-surface-200",
        "animate-fade-in",
      )}
    >
      {/* Checkbox */}
      <input
        aria-label={`Marcar "${todo.todo}" como ${todo.completed ? "pendiente" : "completada"}`}
        checked={todo.completed}
        className="h-4 w-4 shrink-0 cursor-pointer accent-brand-600"
        id={`todo-${todo.id}`}
        type="checkbox"
        onChange={() => onToggle(todo.id, !todo.completed)}
      />

      {/* Text */}
      <label
        className={cn(
          "flex-1 cursor-pointer text-sm leading-snug",
          todo.completed ? "text-surface-400 line-through" : "text-surface-800",
        )}
        htmlFor={`todo-${todo.id}`}
      >
        {todo.todo}
      </label>

      {/* Local indicator + Badge */}
      <div className="flex shrink-0 items-center gap-2">
        {isLocal && (
          <span className="hidden rounded-full bg-brand-50 px-2 py-0.5 text-xs text-brand-600 ring-1 ring-brand-200 sm:inline">
            nueva
          </span>
        )}
        <Badge variant={todo.completed ? "completed" : "pending"}>
          {todo.completed ? "Completada" : "Pendiente"}
        </Badge>
      </div>

      {/* Delete */}
      <Button
        aria-label={`Eliminar tarea "${todo.todo}"`}
        className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100"
        size="icon-sm"
        variant="ghost"
        onClick={() => onDelete(todo.id)}
      >
        <Trash2 className="h-3.5 w-3.5 text-red-400" />
      </Button>
    </div>
  );
}
