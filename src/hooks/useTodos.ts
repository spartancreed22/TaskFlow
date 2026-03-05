"use client";

import { useCallback, useEffect, useMemo, useReducer } from "react";

import * as api from "@/lib/api";
import { generateLocalId } from "@/lib/utils";
import type {
  AsyncStatus,
  FilterStatus,
  PaginationState,
  Todo,
  TodosState,
  UseTodosReturn,
} from "@/types/todo";

// ─── Reducer ─────────────────────────────────────────────────────────────────
// Using useReducer instead of multiple useStates to keep all related state
// transitions in one place and avoid stale closure bugs.

type Action =
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; payload: { todos: Todo[]; total: number } }
  | { type: "FETCH_ERROR"; payload: string }
  | { type: "ADD_TODO"; payload: Todo }
  | { type: "UPDATE_TODO"; payload: Todo }
  | { type: "REMOVE_TODO"; payload: number }
  | { type: "SET_FILTER"; payload: FilterStatus }
  | { type: "SET_PAGE"; payload: number };

const initialState: TodosState = {
  todos: [],
  localTodos: [],
  pagination: { page: 0, limit: api.TODOS_LIMIT, total: 0 },
  filter: "all",
  status: "idle",
  error: null,
};

function todosReducer(state: TodosState, action: Action): TodosState {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, status: "loading", error: null };

    case "FETCH_SUCCESS":
      return {
        ...state,
        status: "success",
        todos: action.payload.todos,
        pagination: { ...state.pagination, total: action.payload.total },
        error: null,
      };

    case "FETCH_ERROR":
      return { ...state, status: "error", error: action.payload };

    case "ADD_TODO":
      // Prepend locally created todo so it's visible immediately on page 1.
      // localTodos tracks todos added this session (not from API) to avoid
      // them disappearing when paginating (since API doesn't persist them).
      return {
        ...state,
        localTodos: [action.payload, ...state.localTodos],
      };

    case "UPDATE_TODO": {
      const updateList = (list: Todo[]) =>
        list.map((t) => (t.id === action.payload.id ? { ...t, ...action.payload } : t));
      return {
        ...state,
        todos: updateList(state.todos),
        localTodos: updateList(state.localTodos),
      };
    }

    case "REMOVE_TODO":
      return {
        ...state,
        todos: state.todos.filter((t) => t.id !== action.payload),
        localTodos: state.localTodos.filter((t) => t.id !== action.payload),
      };

    case "SET_FILTER":
      return { ...state, filter: action.payload };

    case "SET_PAGE":
      return {
        ...state,
        pagination: { ...state.pagination, page: action.payload },
      };

    default:
      return state;
  }
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useTodos(): UseTodosReturn {
  const [state, dispatch] = useReducer(todosReducer, initialState);

  // ── Fetch ────────────────────────────────────────────────────────────────

  const fetchTodos = useCallback(async (page: number = 0) => {
    dispatch({ type: "FETCH_START" });
    try {
      const data = await api.fetchTodos(page);
      dispatch({ type: "FETCH_SUCCESS", payload: { todos: data.todos, total: data.total } });
    } catch {
      dispatch({ type: "FETCH_ERROR", payload: "No se pudo cargar las tareas. Intenta de nuevo." });
    }
  }, []);

  // ── Initial load ─────────────────────────────────────────────────────────

  useEffect(() => {
    void fetchTodos(0);
  }, [fetchTodos]);

  // ── Create ───────────────────────────────────────────────────────────────

  const createTodo = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    try {
      const newTodo = await api.createTodo({
        todo: trimmed,
        completed: false,
        // DummyJSON requires a userId. Using 1 as a static value since
        // there's no auth in this app and the API doesn't persist anyway.
        userId: 1,
      });

      // Give the local todo a unique negative id to avoid collisions with API ids.
      const localTodo: Todo = { ...newTodo, id: generateLocalId() };
      dispatch({ type: "ADD_TODO", payload: localTodo });
    } catch {
      throw new Error("No se pudo crear la tarea. Intenta de nuevo.");
    }
  }, []);

  // ── Toggle ───────────────────────────────────────────────────────────────
  // Strategy: OPTIMISTIC UPDATE.
  // We update local state immediately for instant feedback, then call the API.
  // If the API fails, we revert the change.
  // Rationale: toggling a checkbox is a low-risk, reversible operation and
  // the UX benefit of instant feedback outweighs the rare case of failure.

  const toggleTodo = useCallback(async (id: number, completed: boolean) => {
    // Optimistic update
    const optimisticTodo = { id, todo: "", completed, userId: 0 };
    dispatch({ type: "UPDATE_TODO", payload: optimisticTodo });

    try {
      const updated = await api.updateTodo(id, { completed });
      dispatch({ type: "UPDATE_TODO", payload: updated });
    } catch {
      // Revert on failure
      const revertedTodo = { id, todo: "", completed: !completed, userId: 0 };
      dispatch({ type: "UPDATE_TODO", payload: revertedTodo });
      throw new Error("No se pudo actualizar la tarea. Intenta de nuevo.");
    }
  }, []);

  // ── Delete ───────────────────────────────────────────────────────────────

  const deleteTodo = useCallback(async (id: number) => {
    try {
      await api.deleteTodo(id);
      dispatch({ type: "REMOVE_TODO", payload: id });
    } catch {
      throw new Error("No se pudo eliminar la tarea. Intenta de nuevo.");
    }
  }, []);

  // ── Pagination ───────────────────────────────────────────────────────────

  const goToPage = useCallback(
    (page: number) => {
      dispatch({ type: "SET_PAGE", payload: page });
      void fetchTodos(page);
    },
    [fetchTodos],
  );

  // ── Filter ───────────────────────────────────────────────────────────────
  // Filtering is purely local — no extra API calls.

  const setFilter = useCallback((filter: FilterStatus) => {
    dispatch({ type: "SET_FILTER", payload: filter });
  }, []);

  // ── Derived State ────────────────────────────────────────────────────────
  // Combine API todos with locally created todos for the current view.

  const allVisibleTodos = useMemo(
    () => [...state.localTodos, ...state.todos],
    [state.localTodos, state.todos],
  );

  const filteredTodos = useMemo(() => {
    switch (state.filter) {
      case "completed":
        return allVisibleTodos.filter((t) => t.completed);
      case "pending":
        return allVisibleTodos.filter((t) => !t.completed);
      default:
        return allVisibleTodos;
    }
  }, [allVisibleTodos, state.filter]);

  return {
    todos: allVisibleTodos,
    filteredTodos,
    pagination: state.pagination,
    filter: state.filter,
    status: state.status as AsyncStatus,
    error: state.error,
    fetchTodos,
    createTodo,
    toggleTodo,
    deleteTodo,
    setFilter,
    goToPage,
  };
}
