import { TodoList } from "@/components/todo/TodoList";

/**
 * Home page — single-page application entry point.
 * Keeps the page component minimal; all logic lives in <TodoList> and its hooks.
 */
export default function Home() {
  return (
    <main className="min-h-screen px-4 py-10 sm:px-6">
      <TodoList />
    </main>
  );
}
