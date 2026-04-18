import type { RunPromptInput, RunPromptResult } from "@/lib/prompt-run-types";

function delay(ms: number) {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function mockOne(input: RunPromptInput): Promise<RunPromptResult> {
  const trimmed = input.prompt.trim();
  if (!trimmed) {
    return {
      columnId: input.columnId,
      content: "",
      error: "Prompt is empty for this column.",
    };
  }

  await delay(320 + Math.floor(Math.random() * 520));

  const preview =
    trimmed.length > 220 ? `${trimmed.slice(0, 220)}…` : trimmed;

  const content = [
    "[Mock mode] No OpenAI request was sent. Add `OPENAI_API_KEY` to `.env.local` (or unset `MOCK_AI`) when you want real completions.",
    "",
    `**Column ${input.columnId}** · \`${input.model}\` · temp **${input.temperature}** · max_tokens **${input.maxTokens}**`,
    "",
    "---",
    "",
    "**Your prompt (preview)**",
    "",
    `> ${preview.replace(/\n/g, "\n> ")}`,
    "",
    "**Sample assistant body** (placeholder for layout, copy, export, and typing animation):",
    "",
    "Lorem ipsum dolor sit amet: in a real run this block would be the model answer. Adjust parameters in each column and run again to compare how the UI behaves side by side.",
  ].join("\n");

  return { columnId: input.columnId, content };
}

/**
 * Same shape as the live path: one Promise per column, all started together.
 */
export function runMockPromptsParallel(
  inputs: RunPromptInput[],
): Promise<RunPromptResult[]> {
  return Promise.all(inputs.map((input) => mockOne(input)));
}
