"use client";

import { ClipboardList } from "lucide-react";
import { useCallback } from "react";

import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { TodoListSkeleton } from "@/components/ui/Skeleton";
import { ToastContainer } from "@/components/ui/ToastContainer";
import { ErrorState } from "@/components/todo/ErrorState";
import { FilterBar } from "@/components/todo/FilterBar";
import { Pagination } from "@/components/todo/Pagination";
import { TodoForm } from "@/components/todo/TodoForm";
import { TodoItem } from "@/components/todo/TodoItem";
import { useConfirmDialog } from "@/hooks/useConfirmDialog";
import { useToast } from "@/hooks/useToast";
import { useTodos } from "@/hooks/useTodos";

/**
 * Main feature component that wires together all todo functionality.
 * Acts as the "page controller" — it holds no business logic itself,
 * only composes hooks and child components.
 */
export function TodoList() {
  const {
    todos,
    filteredTodos,
    pagination,
    filter,
    status,
    error,
    fetchTodos,
    createTodo,
    toggleTodo,
    deleteTodo,
    setFilter,
    goToPage,
  } = useTodos();

  const { toasts, showSuccess, showError, dismiss } = useToast();
  const { dialogState, openConfirm, closeConfirm, handleConfirm } = useConfirmDialog();

  // ── Handlers ────────────────────────────────────────────────────────────

  const handleCreate = useCallback(
    async (text: string) => {
      try {
        await createTodo(text);
        showSuccess("Tarea creada correctamente.");
      } catch {
        showError("No se pudo crear la tarea. Intenta de nuevo.");
      }
    },
    [createTodo, showSuccess, showError],
  );

  const handleToggle = useCallback(
    async (id: number, completed: boolean) => {
      try {
        await toggleTodo(id, completed);
      } catch {
        showError("No se pudo actualizar la tarea.");
      }
    },
    [toggleTodo, showError],
  );

  const handleDeleteRequest = useCallback(
    (id: number) => {
      const todo = todos.find((t) => t.id === id);
      openConfirm({
        title: "Eliminar tarea",
        description: `¿Estás seguro de que deseas eliminar "${todo?.todo ?? "esta tarea"}"? Esta acción no se puede deshacer.`,
        onConfirm: async () => {
          try {
            await deleteTodo(id);
            showSuccess("Tarea eliminada.");
          } catch {
            showError("No se pudo eliminar la tarea.");
          }
        },
      });
    },
    [todos, openConfirm, deleteTodo, showSuccess, showError],
  );

  const handleRetry = useCallback(() => {
    void fetchTodos(pagination.page);
  }, [fetchTodos, pagination.page]);

  // ── Derived ──────────────────────────────────────────────────────────────

  const isLoading = status === "loading";
  const isError = status === "error";

  // Build local vs API id sets for isLocal flag
  const localIds = new Set(todos.filter((t) => t.id < 0).map((t) => t.id));

  const counts = {
    all: todos.length,
    completed: todos.filter((t) => t.completed).length,
    pending: todos.filter((t) => !t.completed).length,
  };

  // ── Render ───────────────────────────────────────────────────────────────

  return (
    <>
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-surface-900">TaskFlow</h1>
          <p className="mt-0.5 text-sm text-surface-500">
            Gestiona tus tareas de forma simple y eficiente.
          </p>
        </div>

        {/* Create form */}
        <TodoForm onSubmit={handleCreate} />

        {/* Filter bar */}
        <FilterBar active={filter} counts={counts} onChange={setFilter} />

        {/* Todo list */}
        <div className="flex flex-col gap-2">
          {isLoading && <TodoListSkeleton />}

          {isError && !isLoading && (
            <ErrorState message={error ?? "Error desconocido."} onRetry={handleRetry} />
          )}

          {!isLoading && !isError && filteredTodos.length === 0 && (
            <EmptyState
              description={
                filter === "all"
                  ? "Agrega una nueva tarea usando el formulario de arriba."
                  : `No hay tareas ${filter === "completed" ? "completadas" : "pendientes"}.`
              }
              icon={<ClipboardList className="h-8 w-8" />}
              title={filter === "all" ? "Sin tareas por aquí" : "Sin resultados"}
            />
          )}

          {!isLoading &&
            !isError &&
            filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                isLocal={localIds.has(todo.id)}
                todo={todo}
                onDelete={handleDeleteRequest}
                onToggle={handleToggle}
              />
            ))}
        </div>

        {/* Pagination */}
        {!isError && (
          <Pagination disabled={isLoading} pagination={pagination} onPageChange={goToPage} />
        )}
      </div>

      {/* Confirm dialog */}
      <ConfirmDialog
        confirmLabel="Eliminar"
        description={dialogState.description}
        isOpen={dialogState.isOpen}
        title={dialogState.title}
        onCancel={closeConfirm}
        onConfirm={handleConfirm}
      />

      {/* Toast notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </>
  );
}
