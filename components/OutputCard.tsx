"use client";

import { AiThinking } from "@/components/ai-thinking";
import { TypingReveal } from "@/components/TypingReveal";
import type { ColumnId, OutputState } from "@/store/usePromptStore";
import { motion } from "framer-motion";
import { useCallback } from "react";

type OutputCardProps = {
  columnId: ColumnId;
  title: string;
  output: OutputState;
};

async function copyToClipboard(value: string) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = value;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }
}

export function OutputCard({ columnId, title, output }: OutputCardProps) {
  const onCopy = useCallback(() => {
    void copyToClipboard(output.text);
  }, [output.text]);

  const showTyping = output.status === "done" && output.text.length > 0;

  return (
    <motion.section
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex min-h-[200px] flex-col rounded-xl border border-[color:var(--border)] bg-[color:var(--card)] p-4"
    >
      <header className="mb-2 flex items-center justify-between gap-2">
        <h3 className="font-serif text-lg text-[color:var(--foreground)]">
          Output {columnId}
        </h3>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCopy}
            disabled={!output.text}
            className="rounded-md border border-[color:var(--border)] px-2 py-1 text-xs text-[color:var(--foreground)] transition enabled:hover:border-[color:var(--accent)] disabled:opacity-40"
          >
            Copy
          </button>
        </div>
      </header>

      <p className="mb-2 text-xs text-[color:var(--muted)]">{title}</p>

      <div className="flex-1 rounded-lg border border-dashed border-[color:var(--border)] bg-[color:var(--bg)]/60 p-3">
        {output.status === "loading" && (
          <AiThinking label="AI is thinking" />
        )}
        {output.status === "error" && (
          <p className="text-sm text-red-400">{output.error ?? "Error"}</p>
        )}
        {output.status === "idle" && (
          <p className="text-sm text-[color:var(--muted)]">
            Run to see the response here.
          </p>
        )}
        {showTyping && <TypingReveal text={output.text} />}
      </div>
    </motion.section>
  );
}
