"use client";

import { runPromptsParallel } from "@/app/actions/run-prompts";
import { HistoryPanel } from "@/components/HistoryPanel";
import { OutputCard } from "@/components/OutputCard";
import { PromptEditor } from "@/components/PromptEditor";
import { RunBar } from "@/components/RunBar";
import { TemplateStrip } from "@/components/TemplateStrip";
import { ThemeToggle } from "@/components/theme-toggle";
import { buildMarkdownExport, downloadText } from "@/lib/export-markdown";
import {
  usePromptStore,
  type ColumnId,
} from "@/store/usePromptStore";
import type { AiRunMode } from "@/lib/prompt-run-types";
import { useCallback, useMemo, useState } from "react";

const order: ColumnId[] = ["A", "B", "C"];

export function PlaygroundClient() {
  const model = usePromptStore((s) => s.model);
  const columns = usePromptStore((s) => s.columns);
  const outputs = usePromptStore((s) => s.outputs);
  const setOutput = usePromptStore((s) => s.setOutput);
  const resetOutputsLoading = usePromptStore((s) => s.resetOutputsLoading);
  const pushHistory = usePromptStore((s) => s.pushHistory);

  const [running, setRunning] = useState(false);
  const [lastRunMode, setLastRunMode] = useState<AiRunMode | null>(null);

  const handleRun = useCallback(async () => {
    pushHistory();
    resetOutputsLoading();
    setRunning(true);
    try {
      const inputs = columns.map((c) => ({
        columnId: c.id,
        prompt: c.prompt,
        temperature: c.temperature,
        maxTokens: c.maxTokens,
        model,
      }));
      const batch = await runPromptsParallel(inputs);
      setLastRunMode(batch.mode);
      const { results } = batch;
      for (const r of results) {
        const id = r.columnId as ColumnId;
        if (r.error) {
          setOutput(id, {
            status: "error",
            error: r.error,
            text: "",
          });
        } else {
          setOutput(id, {
            status: "done",
            text: r.content,
          });
        }
      }
    } finally {
      setRunning(false);
    }
  }, [columns, model, pushHistory, resetOutputsLoading, setOutput]);

  const exportMd = useCallback(() => {
    const md = buildMarkdownExport({
      model,
      columns,
      outputs: {
        A: { text: outputs.A.text, error: outputs.A.error },
        B: { text: outputs.B.text, error: outputs.B.error },
        C: { text: outputs.C.text, error: outputs.C.error },
      },
    });
    const safe = new Date().toISOString().replace(/[:.]/g, "-");
    downloadText(`prompt-playground-${safe}.md`, md);
  }, [columns, model, outputs.A, outputs.B, outputs.C]);

  const headerSubtitle = useMemo(
    () =>
      "Describe three prompts, tune parameters per column, and compare outputs side by side. If OPENAI_API_KEY is not set, runs use local mock text (no OpenAI charges).",
    [],
  );

  return (
    <div className="mx-auto flex min-h-full max-w-7xl flex-col gap-8 px-4 py-8 md:px-8">
      <header className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="font-serif text-3xl tracking-tight text-[color:var(--foreground)] md:text-4xl">
            AI Prompt Playground
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[color:var(--muted)]">
            {headerSubtitle}
          </p>
          {lastRunMode === "mock" && (
            <p
              className="mt-3 max-w-2xl rounded-lg border border-[color:var(--accent)]/45 bg-[color:var(--accent)]/12 px-3 py-2 text-xs text-[color:var(--foreground)]"
              role="status"
            >
              Mock mode: no API key required. Outputs are local placeholders—add{" "}
              <code className="rounded bg-[color:var(--card)] px-1">OPENAI_API_KEY</code>{" "}
              to <code className="rounded bg-[color:var(--card)] px-1">.env.local</code>{" "}
              for real completions. Set{" "}
              <code className="rounded bg-[color:var(--card)] px-1">MOCK_AI=true</code>{" "}
              to stay on mock even if a key is present.
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportMd}
            className="rounded-lg border border-[color:var(--border)] bg-[color:var(--card)] px-3 py-1.5 text-sm text-[color:var(--foreground)] transition hover:border-[color:var(--accent)]"
          >
            Export Markdown
          </button>
          <ThemeToggle />
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_280px]">
        <div className="flex min-w-0 flex-col gap-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <TemplateStrip />
            <span className="text-xs text-[color:var(--muted)]">
              Auto-save: prompts and history use local storage.
            </span>
          </div>

          <PromptEditor onRun={handleRun} />
          <RunBar onRun={handleRun} running={running} />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {order.map((id) => (
              <OutputCard
                key={id}
                columnId={id}
                title={model}
                output={outputs[id]}
              />
            ))}
          </div>
        </div>

        <HistoryPanel />
      </div>
    </div>
  );
}
