import { ThemeProvider } from "@/components/theme-provider";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "AI Prompt Playground",
  description:
    "Write prompts, run them in parallel, and compare outputs side by side.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-theme="dark"
      className={`${inter.variable} ${playfair.variable} h-full`}
    >
      <body className="min-h-full bg-[color:var(--bg)] font-sans text-[color:var(--foreground)] antialiased">
        <ThemeProvider>
          <div className="min-h-full">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
