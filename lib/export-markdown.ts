import type { ColumnConfig } from "@/store/usePromptStore";

export function buildMarkdownExport(args: {
  model: string;
  columns: ColumnConfig[];
  outputs: Record<string, { text: string; error?: string }>;
}) {
  const lines: string[] = [];
  lines.push(`# AI Prompt Playground export`);
  lines.push("");
  lines.push(`- Model: \`${args.model}\``);
  lines.push(`- Generated: ${new Date().toISOString()}`);
  lines.push("");

  for (const c of args.columns) {
    lines.push(`## Prompt ${c.id}`);
    lines.push("");
    lines.push("```");
    lines.push(c.prompt || "(empty)");
    lines.push("```");
    lines.push("");
    const out = args.outputs[c.id];
    lines.push(`### Output ${c.id}`);
    lines.push("");
    if (out?.error) {
      lines.push(`Error: ${out.error}`);
    } else {
      lines.push(out?.text?.trim() || "(no output)");
    }
    lines.push("");
  }

  return lines.join("\n");
}

export function downloadText(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
