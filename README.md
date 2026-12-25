# Groundwork

A free study roadmap for AI engineering: RAG, evaluation, GraphRAG and agents.
Roadmap graph, per-topic checklists with progress saved in the browser, search and filters,
quick checks, interview questions and Python exercises.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in dist/
```

## How it's organised

- `plan.md` is the source of truth for the topic inventory (section 4) and prerequisites (section 3).
  After editing it, run `npm run roadmap` to regenerate `src/data/roadmap.json`.
- `src/content/*.js` holds topic pages, keyed by topic id. Add a batch file and import it in `src/content/index.js`.
- `src/api/index.js` is the only data layer. It reads bundled files and `localStorage` today.
  Build with `VITE_API_URL=https://your-api` to use a backend instead (see plan.md section 8 for the endpoints).

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages
(Settings → Pages → Source: GitHub Actions).
