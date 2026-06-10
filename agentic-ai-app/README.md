# Learn Agentic AI — Interactive Roadmap

An interactive single-page web app that teaches you how to learn and build
**agentic AI**, from LLM foundations through to production deployment. Built
with [Next.js](https://nextjs.org) (App Router) and deployed on
[Vercel](https://vercel.com).

## Features

- **5-module roadmap** — Foundations → Core → Advanced → Production, with
  expandable lessons.
- **Progress tracking** — tick off modules; progress is saved to the browser
  via `localStorage`.
- **Principles, projects, and curated resources** — the opinionated parts you
  won't get from a tutorial index.

## Run locally

```bash
cd agentic-ai-app
npm install
npm run dev
# open http://localhost:3000
```

## Build

```bash
npm run build && npm start
```

## Deploy to Vercel

This app is a zero-config Next.js project. To deploy:

1. Push the repo to GitHub (already done on this branch).
2. In [Vercel](https://vercel.com/new), import the repository.
3. Set the **Root Directory** to `agentic-ai-app` (the app lives in a
   subfolder so it doesn't collide with the repo's Python ML scripts).
4. Framework preset auto-detects as **Next.js** — click **Deploy**.

No environment variables are required.

## Stack

- Next.js 15 (App Router, React 19, TypeScript)
- Plain CSS (no UI framework) — fast, no build-time bloat
- Client-side state only — no backend or database needed
