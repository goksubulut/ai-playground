"use client";

import { usePromptStore } from "@/store/usePromptStore";

const MODELS = ["gpt-4o", "gpt-4.1", "gpt-4-turbo"] as const;

type RunBarProps = {
  onRun: () => void;
  running: boolean;
};

export function RunBar({ onRun, running }: RunBarProps) {
  const model = usePromptStore((s) => s.model);
  const setModel = usePromptStore((s) => s.setModel);

  return (
    <div className="flex flex-col items-center justify-center gap-4 border-y border-[color:var(--border)] py-6">
      <div className="flex flex-wrap items-end justify-center gap-4">
        <label className="flex flex-col gap-1 text-xs text-[color:var(--muted)]">
          Model
          <select
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="min-w-[140px] rounded-lg border border-[color:var(--border)] bg-[color:var(--card)] px-3 py-2 text-sm text-[color:var(--foreground)]"
          >
            {MODELS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={onRun}
          disabled={running}
          className="rounded-lg bg-[color:var(--accent)] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[color:var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {running ? "Running…" : "Run all (parallel)"}
        </button>
      </div>
      <p className="text-center text-xs text-[color:var(--muted)]">
        Keyboard: ⌘ or Ctrl + Enter to run from a prompt field. Requests run in
        parallel with{" "}
        <code className="rounded bg-[color:var(--card)] px-1">Promise.all</code>
        .
      </p>
    </div>
  );
}
