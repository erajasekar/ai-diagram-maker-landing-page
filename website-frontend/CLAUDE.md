# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development
npm run dev          # Start dev server at localhost:4321
npm run build        # Build to ./dist/
npm run preview      # Preview production build locally

# Code quality
npm run check        # Run all checks (astro check + eslint + prettier)
npm run check:astro  # TypeScript & Astro validation only
npm run check:eslint # Lint only
npm run fix          # Auto-fix lint + formatting issues

# SEO
npm run check:seo    # Compare meta tags across pages
```

## Architecture

This is an **Astro 5.0 static site** with hybrid rendering for API routes. It's a marketing + demo platform for an AI diagram generation SaaS (aidiagrammaker.com).

**Key technology choices:**
- Astro (static output) + Vercel adapter
- Tailwind CSS with dark mode (`class` strategy)
- Vanilla JS for all client-side interactivity — no React/Vue in the bundle
- Astro Content Collections for blog posts and glossary entries
- D2 (Declarative Diagramming) for diagram rendering via `astro-d2`

**Path alias:** `~/` maps to `src/`

## Key Directories

- `src/pages/api/` — Server-side API routes (not static). Currently just `generate-diagram.ts` which proxies to the backend service
- `src/components/diagram-generator/` — The interactive demo UI (textarea input → API call → SVG output)
- `src/utils/diagram-generator/` — Client-side logic: `api.ts` (fetch), `handlers.ts` (event listeners), `ui.ts` (DOM updates)
- `src/components/widgets/` — Large reusable page sections (Hero, Features, FAQs, etc.)
- `src/data/post/` — Blog MDX/MD files
- `src/data/glossary/` — Glossary MDX/MD files
- `src/content/config.ts` — Content collection schemas
- `src/config.yaml` — Site-wide metadata, analytics IDs, blog settings

## Environment Variables

```
DIAGRAM_APP_BASE_URL    # Backend service URL
DIAGRAM_APP_API_TOKEN   # Bearer token for backend API
CHECKOUT_URL_*          # LemonSqueezy checkout links (Plus/Max tiers)
```

Dev uses `.env`, production uses `.env.prod`.

## Diagram Generator Flow

The interactive demo on each generator page works as follows:
1. User types prompt in `DiagramGeneratorInput.astro`
2. `handlers.ts` listens for button click or Enter key
3. `api.ts` collects a FingerprintJS browser fingerprint, POSTs to `/api/generate-diagram`
4. The API route proxies the request to the backend with the `DIAGRAM_APP_API_TOKEN` bearer token
5. `ui.ts` renders the returned SVG and D2 code into the DOM

Rate limiting is enforced by the backend based on browser fingerprint. The frontend detects rate limit errors and shows an upgrade prompt via `alerts.ts`.

## Content Collections

Blog posts and glossary entries use Astro Content Collections with schema validation. The `src/utils/blog.ts` and `src/utils/glossary.ts` utilities handle querying, pagination, and URL generation. Permalinks use date+slug patterns defined in `src/utils/permalinks.ts`.

## Adding New Diagram Types

Each diagram type has its own page (e.g., `src/pages/ai-flowchart-generator.astro`). To add a new type: create a new page, use the `DiagramGenerator` widget with the appropriate `diagramType` prop, and ensure the backend supports that type.
