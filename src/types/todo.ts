// ─── Domain Types ───────────────────────────────────────────────────────────

export interface Todo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

// ─── API Response Types ──────────────────────────────────────────────────────

export interface TodosResponse {
  todos: Todo[];
  total: number;
  skip: number;
  limit: number;
}

export interface CreateTodoPayload {
  todo: string;
  completed: boolean;
  userId: number;
}

export interface UpdateTodoPayload {
  completed: boolean;
}

// ─── UI / State Types ────────────────────────────────────────────────────────

export type FilterStatus = "all" | "completed" | "pending";

export type AsyncStatus = "idle" | "loading" | "success" | "error";

export interface PaginationState {
  page: number;
  limit: number;
  total: number;
}

export interface TodosState {
  todos: Todo[];
  localTodos: Todo[]; // tracks locally created todos
  pagination: PaginationState;
  filter: FilterStatus;
  status: AsyncStatus;
  error: string | null;
}

// ─── Hook Return Types ───────────────────────────────────────────────────────

export interface UseTodosReturn {
  todos: Todo[];
  filteredTodos: Todo[];
  pagination: PaginationState;
  filter: FilterStatus;
  status: AsyncStatus;
  error: string | null;
  fetchTodos: (page?: number) => Promise<void>;
  createTodo: (text: string) => Promise<void>;
  toggleTodo: (id: number, completed: boolean) => Promise<void>;
  deleteTodo: (id: number) => Promise<void>;
  setFilter: (filter: FilterStatus) => void;
  goToPage: (page: number) => void;
}
