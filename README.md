# S4HiL — developer portfolio

Professional portfolio foundation for **Sahil Mukesh Shah**. **Phase 2 only**: typed content, responsive application shell, local assets, tooling and tests. The final cinematic animations, full showcases, timelines and assistant are later phases.

## Launch

Use Node 26+ and npm 11+ (the inspected environment is Node 26.13.1 / npm 11.20.0; `.nvmrc` selects Node 26.13.1).

```sh
cd /Users/amey850/Projects/S4HiL-Portfolio
npm ci
npm run dev
```

Open **http://127.0.0.1:5173/**. If Vite selects another port because 5173 is occupied, use the URL it prints. For an exact port: `npm run dev -- --port 5173 --strictPort`. Use `--host 0.0.0.0` only when intentionally exposing the development server to your local network.

## Commands

| Command                | Purpose                                                       |
| ---------------------- | ------------------------------------------------------------- |
| `npm run dev`          | Start Vite locally                                            |
| `npm run typecheck`    | Check strict TypeScript app and tool configs                  |
| `npm run lint`         | ESLint, TypeScript and React hooks checks                     |
| `npm run format:check` | Check Prettier formatting                                     |
| `npm run format`       | Apply formatting                                              |
| `npm test`             | Run Vitest component behavior tests                           |
| `npm run test:watch`   | Watch unit/component tests                                    |
| `npm run test:e2e`     | Run Playwright in desktop, tablet and mobile Chromium layouts |
| `npm run build`        | Type-check and build `dist/`                                  |
| `npm run preview`      | Preview the production build locally                          |

Before the first browser run on a clean machine:

```sh
npx playwright install chromium
npm run test:e2e
```

Alternatively, with Google Chrome already installed: `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e`. The browser suite uses port 5173, starts Vite automatically, and reuses an available development server outside CI. CI retries failed tests twice; local runs do not retry. Reports are in ignored `playwright-report/` and `test-results/`.

## Structure and editing

```text
src/
  app/                  Application composition and behavior tests
  components/layout/    Header, static hero, about preview, project index, footer
  components/ui/        Shared résumé link
  content/              Typed identity, projects, professional facts and phase roadmap
  styles/               Tailwind entry, global styling and centralized design tokens
  assets/images/        Optimized portrait derivatives
  assets/fonts/         Font provenance and future licensed custom fonts
  test/                 Vitest setup
public/
  resume/               Supplied résumé download
  projects/             Future owner-supplied project media
refrences/              Unmodified supplied source files (original spelling)
docs/reference-analysis/  Timestamped findings, contact sheets and keyframes
tests/e2e/              Browser checks
```

Edit portfolio facts, project statuses, technologies and destinations in `src/content/portfolio.ts`. Types are in `src/content/types.ts`; the three-project tuple enforces the requested project count. `src/content/sections.ts` records the full later-phase architecture without pretending those features exist.

Project `media` supports `logo`, `cover`, `{src, alt}` screenshots and `demoVideo`. Put future owner-supplied media in `public/projects/<project-id>/`; use a deployment-base-aware path when assigning it, e.g. `` `${import.meta.env.BASE_URL}projects/spendsync/cover.webp` ``. `links.github` and `links.live` are optional: leave them absent until a real destination is supplied. `technologies.demonstrated` and `technologies.planned` must remain distinct. The Phase 2 index displays descriptions/status and any supplied links; rich media rendering belongs to Phase 5.

Adjust the palette, typography, gutters, motion durations and section rhythm in `src/styles/tokens.css`. Tailwind v4 is wired through the Vite plugin and CSS `@theme`; it does not need a legacy Tailwind config file. Inter Variable is self-hosted from its pinned Fontsource package and uses unicode subsets. No remote font request is required.

## Content and asset integrity

Professional facts are sourced from page 1 of the supplied résumé. The owner's current brief overrides its older project statuses: Gym Automation is **demo ready, owner reported**, SpendSync is **in development**, Jarvis AI is **coming soon**. The demo has not been independently inspected. No project links, screenshots, implementation metrics or unspecified technology stacks are invented.

Skills distinguish demonstrated work, academic foundations, cloud/DevOps exposure and ongoing learning. The résumé's education, Drip District internship, certifications and languages are centralized for future section implementation. Phone data is absent from HTML, metadata and content configuration. The downloadable PDF is the unchanged original and retains its own original details.

See `src/assets/README.md` for original hashes, image encoding commands and replacement guidance. The source portrait is PNG despite its `.webp` extension; the app uses valid optimized WebP derivatives. No face/body retouching was performed.

## Dependencies and compatibility

Exact versions are pinned in `package.json` and `package-lock.json`. Core versions: React/DOM 19.3.1, TypeScript 6.0.3, Vite 7.3.8, Tailwind 4.3.5, GSAP 3.15.1, Lenis 1.3.30, Lucide React 1.88.0, Inter 5.3.1. Tests use Vitest 4.1.12 and Playwright 1.65.2; formatting/linting use Prettier 3.10.2 and ESLint 10.16.0.

Official npm version/engine/peer metadata was checked before installation. React plugin 5 is compatible with Vite 7; the available plugin 6 requires Vite 8. TypeScript 6 stays within typescript-eslint's `<6.1` peer range. jest-dom 7 is compatible with Vitest 4; the available next major requires Vitest 5. `npm ls --all` found no invalid/missing peers, and the install audit reported zero vulnerabilities at setup time.

GSAP (including its ScrollTrigger entry point) and Lenis are ready for future phases; neither is imported by the static shell. Three.js is deferred until a purposeful 3D component exists. There is no backend, paid API, analytics service, chat simulation or inactive form.

## Verification and delivery

`PROGRESS.md` records executed checks and remaining scope. `DESIGN_SPEC.md` separates observed video findings from implementation approximations. `AGENTS.md` preserves project requirements for future work.

The browser suite checks actual rendered navigation, skip-link focus, reduced motion, local portrait/PDF delivery, internal anchor targets, project count, page/console errors and horizontal overflow. It does not verify external LinkedIn/GitHub account ownership, credential validity, future project functionality or unimplemented motion. No deployment is performed in Phase 2.

Production output is static `dist/` with a relative Vite base, ready for a later free static-hosting deployment at a root or subdirectory. Do not upload `refrences/`, development dependencies or reference-analysis documents as the site's public output.
