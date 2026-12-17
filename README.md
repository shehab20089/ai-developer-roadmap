# From zero to building with AI

A researched, course-by-course roadmap for developers new to AI development, built from [Claude Academy](https://academy.claude.com/courses)'s current catalog and its "Build with Claude" collection.

**Live site:** https://shehab20089.github.io/ai-developer-roadmap/

- 5 phases, 13 courses, about 29 hours of course time (about 7 weeks at 4 hours a week)
- Tick courses as you finish them. Progress is saved in your browser.
- A small "Build it" project closes each phase.

## Stack

React 19 + TypeScript + Vite, Zustand (persisted progress), plain CSS with design tokens, Vitest.

```
src/
├── main.tsx, App.tsx
├── styles/              # tokens.css (design tokens) + global.css
├── components/          # shared icons
└── features/roadmap/
    ├── data/            # phases, courses, extras, readings (all content lives here)
    ├── hooks/           # useRoadmap: view-ready phases + progress
    ├── stores/          # useProgressStore (persisted to localStorage)
    ├── utils/           # pure progress helpers + tests
    ├── components/      # header, overview, phase section, course card, resources
    └── routes/          # RoadmapPage
```

The original design lives in `design/reference/`.

## Scripts

```bash
npm install
npm start        # dev server
npm test         # unit tests
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

## Deploy

Every push to `main` runs tests, builds, and publishes `dist/` to the `gh-pages` branch (`.github/workflows/deploy.yml`). GitHub Pages serves that branch.

To update the content, edit `src/features/roadmap/data/roadmapData.ts`.
