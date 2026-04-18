"use client";

import { usePromptStore, type HistoryItem } from "@/store/usePromptStore";
import { useCallback } from "react";

function formatWhen(ts: number) {
  try {
    return new Intl.DateTimeFormat("en", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(ts));
  } catch {
    return new Date(ts).toISOString();
  }
}

export function HistoryPanel() {
  const history = usePromptStore((s) => s.history);
  const applyHistory = usePromptStore((s) => s.applyHistory);
  const removeHistoryItem = usePromptStore((s) => s.removeHistoryItem);

  const onSelect = useCallback(
    (item: HistoryItem) => {
      applyHistory(item);
    },
    [applyHistory],
  );

  if (history.length === 0) {
    return (
      <aside className="rounded-xl border border-dashed border-[color:var(--border)] bg-[color:var(--card)]/40 p-4 text-sm text-[color:var(--muted)]">
        <p className="font-serif text-base text-[color:var(--foreground)]">
          History
        </p>
        <p className="mt-2">Saved prompts will appear here (local storage).</p>
      </aside>
    );
  }

  return (
    <aside className="rounded-xl border border-[color:var(--border)] bg-[color:var(--card)] p-4">
      <p className="font-serif text-base text-[color:var(--foreground)]">
        History
      </p>
      <ul className="mt-3 max-h-64 space-y-2 overflow-auto pr-1 text-sm">
        {history.map((item) => (
          <li
            key={item.id}
            className="flex items-start justify-between gap-2 rounded-lg border border-transparent px-2 py-2 hover:border-[color:var(--border)]"
          >
            <button
              type="button"
              className="flex-1 text-left"
              onClick={() => onSelect(item)}
            >
              <span className="block text-[color:var(--foreground)]">
                {item.model} · {formatWhen(item.createdAt)}
              </span>
              <span className="line-clamp-2 text-xs text-[color:var(--muted)]">
                {item.columns.map((c) => c.prompt.trim()).filter(Boolean)[0] ??
                  "Empty snapshot"}
              </span>
            </button>
            <button
              type="button"
              className="text-xs text-[color:var(--muted)] hover:text-red-400"
              onClick={() => removeHistoryItem(item.id)}
              aria-label="Remove from history"
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
