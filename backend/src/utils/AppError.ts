/** Predictable, HTTP-status-aware error class used across services/controllers. */
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;

  constructor(message: string, statusCode = 500, code = "INTERNAL_ERROR") {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.code = code;
  }
}

export class OllamaUnavailableError extends AppError {
  constructor(detail: string) {
    super(
      `Could not reach Ollama. Make sure Ollama is running locally and the model is pulled. (${detail})`,
      503,
      "OLLAMA_UNAVAILABLE"
    );
  }
}

export class ModelResponseError extends AppError {
  constructor(detail: string) {
    super(
      `The local model returned a response InterviewAce couldn't understand. Try again. (${detail})`,
      502,
      "MODEL_RESPONSE_INVALID"
    );
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string) {
    super(`${resource} not found.`, 404, "NOT_FOUND");
  }
}

export class ValidationError extends AppError {
  constructor(detail: string) {
    super(detail, 400, "VALIDATION_ERROR");
  }
}
