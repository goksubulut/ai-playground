"use client";

import { motion } from "framer-motion";

export function AiThinking({ label = "Thinking" }: { label?: string }) {
  return (
    <div
      className="flex items-center gap-3 text-sm text-[color:var(--muted)]"
      role="status"
      aria-live="polite"
    >
      <motion.span
        className="relative flex h-2 w-2"
        aria-hidden
      >
        <motion.span
          className="absolute inline-flex h-full w-full rounded-full bg-[color:var(--accent)] opacity-70"
          animate={{ scale: [1, 1.6, 1], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.span>
      <span>{label}</span>
      <span className="flex gap-1" aria-hidden>
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-1 w-1 rounded-full bg-[color:var(--accent)]"
            animate={{ opacity: [0.2, 1, 0.2], y: [0, -2, 0] }}
            transition={{
              duration: 0.9,
              repeat: Infinity,
              delay: i * 0.15,
              ease: "easeInOut",
            }}
          />
        ))}
      </span>
    </div>
  );
}
