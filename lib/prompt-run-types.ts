export type AiRunMode = "mock" | "live";

export type RunPromptInput = {
  columnId: string;
  prompt: string;
  temperature: number;
  maxTokens: number;
  model: string;
};

export type RunPromptResult = {
  columnId: string;
  content: string;
  error?: string;
};

export type RunBatchResult = {
  mode: AiRunMode;
  results: RunPromptResult[];
};
