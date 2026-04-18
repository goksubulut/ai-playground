"use server";

import { getAiRunMode } from "@/lib/ai-mode";
import { getOpenAI } from "@/lib/openai";
import { runMockPromptsParallel } from "@/lib/mock-ai";
import { formatOpenAIClientError } from "@/lib/openai-errors";
import type {
  RunBatchResult,
  RunPromptInput,
  RunPromptResult,
} from "@/lib/prompt-run-types";

export async function runPromptsParallel(
  inputs: RunPromptInput[],
): Promise<RunBatchResult> {
  const mode = getAiRunMode();

  if (mode === "mock") {
    const results = await runMockPromptsParallel(inputs);
    return { mode: "mock", results };
  }

  let openai: ReturnType<typeof getOpenAI>;
  try {
    openai = getOpenAI();
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "OpenAI client could not be created.";
    return {
      mode: "live",
      results: inputs.map((input) => ({
        columnId: input.columnId,
        content: "",
        error: message,
      })),
    };
  }

  const results = await Promise.all(
    inputs.map(async (input): Promise<RunPromptResult> => {
      const trimmed = input.prompt.trim();
      if (!trimmed) {
        return {
          columnId: input.columnId,
          content: "",
          error: "Prompt is empty for this column.",
        };
      }

      try {
        const completion = await openai.chat.completions.create({
          model: input.model,
          messages: [{ role: "user", content: trimmed }],
          temperature: input.temperature,
          max_tokens: input.maxTokens,
        });

        const text = completion.choices[0]?.message?.content ?? "";
        return { columnId: input.columnId, content: text };
      } catch (err) {
        return {
          columnId: input.columnId,
          content: "",
          error: formatOpenAIClientError(err),
        };
      }
    }),
  );

  return { mode: "live", results };
}
