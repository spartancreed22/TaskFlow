import type { CreateTodoPayload, Todo, TodosResponse, UpdateTodoPayload } from "@/types/todo";

// ─── Config ──────────────────────────────────────────────────────────────────

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://dummyjson.com";
const TODOS_LIMIT = 10;

// ─── Error Handling ──────────────────────────────────────────────────────────

class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new ApiError(response.status, `API error: ${response.status} ${response.statusText}`);
  }
  return response.json() as Promise<T>;
}

// ─── API Functions ───────────────────────────────────────────────────────────

/**
 * Fetch a paginated list of todos.
 * @param page - 0-indexed page number
 */
export async function fetchTodos(page: number = 0): Promise<TodosResponse> {
  const skip = page * TODOS_LIMIT;
  const response = await fetch(`${BASE_URL}/todos?limit=${TODOS_LIMIT}&skip=${skip}`);
  return handleResponse<TodosResponse>(response);
}

/**
 * Fetch a single todo by ID.
 */
export async function fetchTodoById(id: number): Promise<Todo> {
  const response = await fetch(`${BASE_URL}/todos/${id}`);
  return handleResponse<Todo>(response);
}

/**
 * Create a new todo.
 * NOTE: DummyJSON simulates creation — does NOT persist server-side.
 * State must be managed locally after this call.
 */
export async function createTodo(payload: CreateTodoPayload): Promise<Todo> {
  const response = await fetch(`${BASE_URL}/todos/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse<Todo>(response);
}

/**
 * Update a todo's completed status.
 * NOTE: DummyJSON simulates update — does NOT persist server-side.
 */
export async function updateTodo(id: number, payload: UpdateTodoPayload): Promise<Todo> {
  const response = await fetch(`${BASE_URL}/todos/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse<Todo>(response);
}

/**
 * Delete a todo by ID.
 * NOTE: DummyJSON simulates deletion — does NOT persist server-side.
 */
export async function deleteTodo(id: number): Promise<Todo> {
  const response = await fetch(`${BASE_URL}/todos/${id}`, {
    method: "DELETE",
  });
  return handleResponse<Todo>(response);
}

export { TODOS_LIMIT };
