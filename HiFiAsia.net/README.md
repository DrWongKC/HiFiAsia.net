# HiFiAsia.net

Independent high-fidelity audio editorial frontend built with React 19, TypeScript (strict + `erasableSyntaxOnly`), and Vite.

## Features

- **Editorial Journal Index**: Cover story spotlight, responsive essay card grid, discipline category filters with live counts, instant keyword search, and sort options.
- **Long-Form Article Reader**: Clickable article cards open a focused reading view with scroll progress tracking, structured content blocks (headings, pull quotes, bench callouts, reference track listening logs), a sticky Reference Test Bench spec sheet, and related/adjacent article navigation.
- **URL History Synchronization**: Deep-linkable `?article=<slug>` routing with native browser Back/Forward support and automatic document title updates.
- **Studio Dark / Daylight Themes**: Accessible high-contrast dark studio palette and warm archival light theme persisted via `localStorage`.

## Scripts

```bash
npm run dev      # Start Vite development server
npm run lint     # Run ESLint with strict type-checked TypeScript & React Hooks rules
npm run test     # Run Node native TypeScript unit tests
npm run build    # Typecheck (src, vite config, tests) and build production bundle
npm run preview  # Preview production build locally
```

## Structure

- `src/types/article.ts` — Readonly domain models and discriminated `ContentBlock` unions
- `src/data/articles.ts` — Audiophile editorial essays and reference equipment specs
- `src/utils/` — Pure filter/sort selectors, formatters, and exhaustiveness helpers
- `src/hooks/` — History-synced article navigation, theme persistence, and reading progress
- `src/components/` — Modular CSS-Modules UI components, bespoke SVG technical artwork, and error boundary
- `tests/` — Unit tests for selectors, formatters, and dataset invariants
