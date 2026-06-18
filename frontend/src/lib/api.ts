import type { ApiErrorBody } from "@/types/interview.types";

export const API_BASE_URL: string =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000/api";

export class ApiError extends Error {
  public readonly code: string;
  public readonly status: number;
  public readonly details?: Array<{ path: string; message: string }>;

  constructor(message: string, code: string, status: number, details?: Array<{ path: string; message: string }>) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

interface RequestOptions {
  method?: "GET" | "POST" | "DELETE" | "PATCH" | "PUT";
  body?: unknown;
  signal?: AbortSignal;
}

/**
 * Thin fetch wrapper shared by every service module. Surfaces backend
 * error payloads (`{ error: { code, message, details } }`) as a typed
 * `ApiError`, and gives network failures (Express not running) a
 * consistent shape too — the most common failure mode for a local-only
 * tool like this.
 */
export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, signal } = options;

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch {
    throw new ApiError(
      "Couldn't reach the InterviewAce backend. Make sure the server is running on the configured port.",
      "NETWORK_ERROR",
      0
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const isJson = response.headers.get("content-type")?.includes("application/json");
  const payload = isJson ? await response.json().catch(() => null) : null;

  if (!response.ok) {
    const errorBody = payload as ApiErrorBody | null;
    throw new ApiError(
      errorBody?.error?.message ?? `Request failed with status ${response.status}.`,
      errorBody?.error?.code ?? "UNKNOWN_ERROR",
      response.status,
      errorBody?.error?.details
    );
  }

  return payload as T;
}
