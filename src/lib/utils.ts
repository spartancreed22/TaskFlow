import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merges Tailwind classes safely, resolving conflicts */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Generates a temporary local ID for optimistic UI (negative to avoid API id collisions) */
export function generateLocalId(): number {
  return -Date.now();
}
