# AI Prompt Playground

A modern prompt lab: experiment with up to three prompts, compare outputs side by side, and tune temperature and max tokens per column.

<!-- Add a hero GIF for GitHub: save as `docs/demo.gif` and uncomment:
![AI Prompt Playground demo](docs/demo.gif)
-->

Side‑by‑side workflow for daily AI work: write prompts, run them **in parallel** (`Promise.all`), and compare results.

**Live demo:** _Add your deployed URL here (e.g. Vercel)._  
Clone this repo and run locally with the steps below.

## Features

- **Multi-column editor (A / B / C)** with per-column **temperature** and **max tokens**
- **Parallel runs** via a single server action that uses `Promise.all` for fair comparison timing
- **Side-by-side outputs** with a simple typing-style reveal and an “AI is thinking” state (no bare skeletons)
- **Themes:** dark (default) and light, with CSS variables so you can restyle quickly
- **History** (last 50 snapshots) and **auto-save** of prompts via `localStorage` (Zustand `persist`)
- **Templates:** Summarize / Rewrite / Explain (applies to the active column)
- **Export** full session as Markdown; **Copy** per output
- **Keyboard:** ⌘/Ctrl + Enter runs from a prompt field; Tab moves focus A → B → C

## Tech stack

- [Next.js](https://nextjs.org/) (App Router) · [Tailwind CSS v4](https://tailwindcss.com/)
- [Zustand](https://docs.pmnd.rs/zustand/getting-started/introduction) (state + persistence)
- [Framer Motion](https://www.framer.com/motion/) (lightweight motion)
- [OpenAI](https://www.npmjs.com/package/openai) (Chat Completions on the server)

## Getting started

1. **Clone** and install dependencies:

   ```bash
   npm install
   ```

2. **Environment (optional for real AI):**

   - **No API key:** do nothing. The app runs in **mock mode** (local placeholder text, parallel UI still works). Good for layout and UX work without signing up or paying.
   - **Real OpenAI:** copy `.env.example` to `.env.local` and set `OPENAI_API_KEY`.

   ```bash
   cp .env.example .env.local   # macOS / Linux / Git Bash
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env.local
   ```

   Use `MOCK_AI=true` in `.env.local` to **force** mock mode even if a key is set (useful so you do not spend tokens while iterating on the UI).

3. **Run the dev server:**

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) (redirects to `/playground`).

### Models

The UI lists `gpt-4o`, `gpt-4.1`, and `gpt-4-turbo`. Use whichever IDs your OpenAI account supports; failed model names surface as error text in the output columns.

## Hero GIF for GitHub

Record a short screen capture of three columns running, export, and theme toggle. Save it as `docs/demo.gif` (or update the image path in this README).

## Project layout (high level)

- `app/playground` — playground route
- `app/actions/run-prompts.ts` — server action, parallel OpenAI calls
- `components/` — `PromptEditor`, `RunBar`, `OutputCard`, etc.
- `lib/openai.ts` — OpenAI client helper
- `store/usePromptStore.ts` — Zustand store + persisted prompts/history

## Scripts

| Command        | Description           |
| -------------- | --------------------- |
| `npm run dev`  | Development server    |
| `npm run build`| Production build      |
| `npm run start`| Start production app  |
| `npm run lint` | ESLint                |
