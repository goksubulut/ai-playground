"use client";

import type { ColumnConfig, ColumnId } from "@/store/usePromptStore";
import { usePromptStore } from "@/store/usePromptStore";
import {
  useCallback,
  useEffect,
  useRef,
  type KeyboardEvent,
} from "react";

function autoGrow(el: HTMLTextAreaElement | null) {
  if (!el) return;
  el.style.height = "auto";
  el.style.height = `${Math.min(el.scrollHeight, 480)}px`;
}

type PromptEditorProps = {
  onRun: () => void;
};

const labelFor = (id: ColumnId) => {
  switch (id) {
    case "A":
      return "Prompt A";
    case "B":
      return "Prompt B";
    case "C":
      return "Prompt C";
    default:
      return id;
  }
};

export function PromptEditor({ onRun }: PromptEditorProps) {
  const columns = usePromptStore((s) => s.columns);
  const activeColumn = usePromptStore((s) => s.activeColumn);
  const setPrompt = usePromptStore((s) => s.setPrompt);
  const setActiveColumn = usePromptStore((s) => s.setActiveColumn);
  const setColumnNumeric = usePromptStore((s) => s.setColumnNumeric);

  const refs = useRef<Record<ColumnId, HTMLTextAreaElement | null>>({
    A: null,
    B: null,
    C: null,
  });

  const syncHeights = useCallback(() => {
    (["A", "B", "C"] as ColumnId[]).forEach((id) => {
      autoGrow(refs.current[id]);
    });
  }, []);

  useEffect(() => {
    syncHeights();
  }, [columns, syncHeights]);

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>, id: ColumnId) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      onRun();
    }
    if (e.key === "Tab" && !e.shiftKey) {
      const order: ColumnId[] = ["A", "B", "C"];
      const idx = order.indexOf(id);
      if (idx < order.length - 1) {
        e.preventDefault();
        const next = order[idx + 1];
        setActiveColumn(next);
        refs.current[next]?.focus();
      }
    }
  };

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {columns.map((col: ColumnConfig) => {
        const focused = activeColumn === col.id;
        return (
          <section
            key={col.id}
            className={`flex flex-col rounded-xl border bg-[color:var(--card)] p-4 transition-shadow ${
              focused
                ? "border-[color:var(--accent)] shadow-[0_0_0_1px_var(--accent)]"
                : "border-[color:var(--border)] hover:shadow-[0_0_0_1px_color-mix(in_oklab,var(--accent)_35%,transparent)]"
            }`}
          >
            <header className="mb-2 flex items-center justify-between gap-2">
              <h2 className="font-serif text-lg tracking-tight text-[color:var(--foreground)]">
                {labelFor(col.id)}
              </h2>
              <span className="text-xs text-[color:var(--muted)]">
                ⌘/Ctrl + Enter
              </span>
            </header>
            <textarea
              ref={(el) => {
                refs.current[col.id] = el;
              }}
              value={col.prompt}
              onChange={(e) => {
                setPrompt(col.id, e.target.value);
                autoGrow(e.target);
              }}
              onFocus={() => setActiveColumn(col.id)}
              onKeyDown={(e) => onKeyDown(e, col.id)}
              placeholder="Write your prompt…"
              className="min-h-[120px] w-full resize-none rounded-lg border border-transparent bg-transparent px-2 py-2 text-sm leading-relaxed text-[color:var(--foreground)] outline-none ring-0 placeholder:text-[color:var(--muted)] focus:border-[color:var(--accent)]"
              spellCheck={false}
            />
            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-[color:var(--border)] pt-3 text-xs">
              <label className="flex flex-col gap-1 text-[color:var(--muted)]">
                Temperature
                <input
                  type="number"
                  min={0}
                  max={2}
                  step={0.1}
                  value={col.temperature}
                  onChange={(e) =>
                    setColumnNumeric(
                      col.id,
                      "temperature",
                      Number(e.target.value),
                    )
                  }
                  className="rounded border border-[color:var(--border)] bg-[color:var(--bg)] px-2 py-1 text-[color:var(--foreground)]"
                />
              </label>
              <label className="flex flex-col gap-1 text-[color:var(--muted)]">
                Max tokens
                <input
                  type="number"
                  min={64}
                  max={8192}
                  step={64}
                  value={col.maxTokens}
                  onChange={(e) =>
                    setColumnNumeric(
                      col.id,
                      "maxTokens",
                      Number(e.target.value),
                    )
                  }
                  className="rounded border border-[color:var(--border)] bg-[color:var(--bg)] px-2 py-1 text-[color:var(--foreground)]"
                />
              </label>
            </div>
          </section>
        );
      })}
    </div>
  );
}
