import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Playground — AI Prompt Playground",
  description:
    "Compare up to three prompts in parallel with OpenAI models.",
};

export default function PlaygroundLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
