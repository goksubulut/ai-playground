import { APIError, AuthenticationError } from "openai";

/**
 * Maps OpenAI SDK errors to short, actionable copy for the playground UI.
 */
export function formatOpenAIClientError(err: unknown): string {
  if (
    err instanceof AuthenticationError ||
    (err instanceof APIError && err.status === 401)
  ) {
    return [
      "Authentication failed (401).",
      "Your OPENAI_API_KEY is wrong, revoked, or for another organization.",
      "Open https://platform.openai.com/account/api-keys and paste a fresh secret into .env.local,",
      "or use mock mode: remove OPENAI_API_KEY or set MOCK_AI=true.",
    ].join(" ");
  }

  if (err instanceof APIError && err.status === 429) {
    return "Rate limit (429). Wait a moment and try again, or lower max_tokens / usage.";
  }

  if (err instanceof APIError) {
    const code = err.status ?? "?";
    return err.message?.trim()
      ? `${err.message} (HTTP ${code})`
      : `Request failed (HTTP ${code}).`;
  }

  if (err instanceof Error) {
    return err.message;
  }

  return "Request failed.";
}
