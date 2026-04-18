"use client";

import { useEffect, useState } from "react";

type TypingRevealProps = {
  text: string;
  className?: string;
};

/**
 * Lightweight “typing” reveal: scales chunk size so long answers finish in ~2s.
 */
export function TypingReveal({ text, className = "" }: TypingRevealProps) {
  const [shown, setShown] = useState("");

  useEffect(() => {
    if (!text) {
      setShown("");
      return;
    }
    setShown("");
    const targetMs = 1800;
    const tickMs = 14;
    const steps = Math.max(12, Math.floor(targetMs / tickMs));
    let i = 0;
    const id = window.setInterval(() => {
      const chunk = Math.max(1, Math.ceil(text.length / steps));
      i = Math.min(text.length, i + chunk);
      setShown(text.slice(0, i));
      if (i >= text.length) {
        window.clearInterval(id);
      }
    }, tickMs);
    return () => window.clearInterval(id);
  }, [text]);

  return (
    <pre
      className={`whitespace-pre-wrap break-words font-sans text-sm leading-relaxed ${className}`}
    >
      {shown}
    </pre>
  );
}
