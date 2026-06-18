import { randomUUID } from "crypto";

/** Generates a session/record ID. Uses Node's built-in UUID — no extra dependency required. */
export function generateId(): string {
  return randomUUID();
}
