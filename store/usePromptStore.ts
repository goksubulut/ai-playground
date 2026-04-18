import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ColumnId = "A" | "B" | "C";

export type ColumnConfig = {
  id: ColumnId;
  prompt: string;
  temperature: number;
  maxTokens: number;
};

export type OutputState = {
  text: string;
  status: "idle" | "loading" | "done" | "error";
  error?: string;
};

export type HistoryItem = {
  id: string;
  createdAt: number;
  model: string;
  columns: ColumnConfig[];
};

const defaultColumns = (): ColumnConfig[] => [
  { id: "A", prompt: "", temperature: 0.7, maxTokens: 1024 },
  { id: "B", prompt: "", temperature: 0.4, maxTokens: 1024 },
  { id: "C", prompt: "", temperature: 0.2, maxTokens: 1024 },
];

type PromptStore = {
  model: string;
  columns: ColumnConfig[];
  outputs: Record<ColumnId, OutputState>;
  history: HistoryItem[];
  activeColumn: ColumnId;
  setModel: (model: string) => void;
  setPrompt: (id: ColumnId, prompt: string) => void;
  setColumnNumeric: (
    id: ColumnId,
    key: "temperature" | "maxTokens",
    value: number,
  ) => void;
  setActiveColumn: (id: ColumnId) => void;
  setOutput: (id: ColumnId, partial: Partial<OutputState>) => void;
  resetOutputsLoading: () => void;
  applyHistory: (item: HistoryItem) => void;
  pushHistory: () => void;
  removeHistoryItem: (id: string) => void;
};

const emptyOutput = (): OutputState => ({
  text: "",
  status: "idle",
});

export const usePromptStore = create<PromptStore>()(
  persist(
    (set, get) => ({
      model: "gpt-4o",
      columns: defaultColumns(),
      outputs: {
        A: emptyOutput(),
        B: emptyOutput(),
        C: emptyOutput(),
      },
      history: [],
      activeColumn: "A",

      setModel: (model) => set({ model }),
      setPrompt: (id, prompt) =>
        set((s) => ({
          columns: s.columns.map((c) =>
            c.id === id ? { ...c, prompt } : c,
          ),
        })),
      setColumnNumeric: (id, key, value) =>
        set((s) => ({
          columns: s.columns.map((c) =>
            c.id === id ? { ...c, [key]: value } : c,
          ),
        })),
      setActiveColumn: (activeColumn) => set({ activeColumn }),
      setOutput: (id, partial) =>
        set((s) => ({
          outputs: { ...s.outputs, [id]: { ...s.outputs[id], ...partial } },
        })),
      resetOutputsLoading: () =>
        set((s) => ({
          outputs: {
            A: { ...s.outputs.A, status: "loading", error: undefined },
            B: { ...s.outputs.B, status: "loading", error: undefined },
            C: { ...s.outputs.C, status: "loading", error: undefined },
          },
        })),
      applyHistory: (item) =>
        set({
          model: item.model,
          columns: item.columns.map((c) => ({ ...c })),
        }),
      pushHistory: () => {
        const { model, columns, history } = get();
        const hasContent = columns.some((c) => c.prompt.trim().length > 0);
        if (!hasContent) return;
        const entry: HistoryItem = {
          id:
            typeof crypto !== "undefined" &&
            typeof crypto.randomUUID === "function"
              ? crypto.randomUUID()
              : `h-${Date.now()}-${Math.random().toString(16).slice(2)}`,
          createdAt: Date.now(),
          model,
          columns: columns.map((c) => ({ ...c })),
        };
        const next = [entry, ...history].slice(0, 50);
        set({ history: next });
      },
      removeHistoryItem: (id) =>
        set((s) => ({
          history: s.history.filter((h) => h.id !== id),
        })),
    }),
    {
      name: "ai-prompt-playground-v1",
      partialize: (state) => ({
        model: state.model,
        columns: state.columns,
        history: state.history,
      }),
    },
  ),
);
