import type { AiRunMode } from "@/lib/prompt-run-types";

/** Treats obvious README placeholders (e.g. literal `sk-...`) as “no key”. */
function looksLikePlaceholderApiKey(key: string): boolean {
  const t = key.trim();
  if (!t) return true;
  // Common copy-paste mistakes from docs
  if (/^sk-\.{2,}$/.test(t)) return true;
  if (t.toLowerCase() === "sk-...") return true;
  if (/^sk-\.+$/i.test(t)) return true;
  return false;
}

/**
 * - MOCK_AI=true → always offline mock (saves API usage).
 * - No OPENAI_API_KEY, or placeholder → mock so local dev works without a key.
 * - Otherwise → live OpenAI calls.
 */
export function getAiRunMode(): AiRunMode {
  if (process.env.MOCK_AI === "true") {
    return "mock";
  }
  const key = process.env.OPENAI_API_KEY?.trim();
  if (!key || looksLikePlaceholderApiKey(key)) {
    return "mock";
  }
  return "live";
}
