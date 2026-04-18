"use client";

import { usePromptStore, type ColumnId } from "@/store/usePromptStore";
import { useCallback } from "react";

const TEMPLATES: { id: string; label: string; body: string }[] = [
  {
    id: "summarize",
    label: "Summarize",
    body: "Summarize the following clearly in short bullet points:\n\n",
  },
  {
    id: "rewrite",
    label: "Rewrite",
    body: "Rewrite the following for clarity and concision. Keep the meaning:\n\n",
  },
  {
    id: "explain",
    label: "Explain",
    body: "Explain the following in plain language for a thoughtful reader:\n\n",
  },
];

export function TemplateStrip() {
  const activeColumn = usePromptStore((s) => s.activeColumn);
  const setPrompt = usePromptStore((s) => s.setPrompt);
  const columns = usePromptStore((s) => s.columns);

  const append = useCallback(
    (body: string, id: ColumnId) => {
      const current = columns.find((c) => c.id === id)?.prompt ?? "";
      const next = current ? `${current}\n${body}` : body;
      setPrompt(id, next);
    },
    [columns, setPrompt],
  );

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs uppercase tracking-wide text-[color:var(--muted)]">
        Templates
      </span>
      {TEMPLATES.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => append(t.body, activeColumn)}
          className="rounded-full border border-[color:var(--border)] bg-[color:var(--card)] px-3 py-1 text-xs text-[color:var(--foreground)] transition hover:border-[color:var(--accent)] hover:shadow-[0_0_0_1px_var(--accent)]"
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
