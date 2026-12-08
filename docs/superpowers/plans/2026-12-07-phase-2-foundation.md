# S4HiL Phase 2 Foundation Implementation Plan

> **For agentic workers:** Use the execution and verification workflows to complete this authorized Phase 2 assignment. Steps use checkboxes for tracking.

**Goal:** Establish a reviewable, responsive portfolio foundation without implementing Phases 3–8.

**Architecture:** A static React application with strict TypeScript, small semantic layout components, centralized typed content, and CSS design tokens. Original reference assets stay untouched; optimized derivatives and the downloadable résumé have explicit source provenance. Animation dependencies are prepared but cinematic choreography is deferred.

**Tech stack:** React, TypeScript, Vite, Tailwind CSS, CSS, GSAP, Lenis, Lucide, ESLint, Prettier, Vitest, Playwright.

**Spec:** The user-supplied project brief, summarized persistently in `AGENTS.md`, with reference observations in `DESIGN_SPEC.md`.

## Global constraints

- Stop after Phase 2 for review before proceeding to Phase 3.
- Official branding: S4HiL. Professional identity: Sahil Mukesh Shah.
- Display exactly three projects: Gym Automation System (demo ready, owner reported), SpendSync (in development), Jarvis AI (coming soon).
- Never fabricate functionality, metrics, technologies, work history, project media, or live links.
- Preserve portrait identity and every original reference file. Omit the phone number from HTML/content configuration.
- Use free static hosting architecture; no paid APIs or unnecessary backend.
- Support semantic navigation, keyboard access, reduced motion, and responsive layouts.

## Review focus

- Mobile navigation must close on selection and Escape and expose its expanded state.
- Internal anchors must resolve; optional project links must be absent when unavailable.
- Project status copy must distinguish a planned product from a working demonstration.
- Résumé download and portrait must load from local assets; originals must retain their hashes.
- Narrow screens and reduced motion must keep content immediately accessible.

### Task 1: Inspect and establish tooling

**Files:** Root package/config files, `src/test/setup.ts`, reference notes.

**Interfaces:** Produces npm scripts, strict compiler settings, Vitest jsdom environment, and Playwright viewport projects for Task 3.

- [x] Inspect existing files, Git state, environment, actual video, portrait, and résumé.
- [x] Initialize Git in the existing project folder, preserving all supplied files.
- [x] Resolve stable dependency versions and verify peer compatibility against npm metadata.
- [x] Configure Vite/Tailwind, TypeScript, ESLint, Prettier, Vitest, and Playwright.

### Task 2: Typed content, assets, and application shell

**Files:** `src/content/{types,portfolio}.ts`, `src/app/App.tsx`, `src/components/layout/*`, `src/components/ui/*`, `src/styles/*`, `src/main.tsx`, `index.html`, asset directories.

**Interfaces:** `portfolio` exports factual identity/professional content and exactly three typed projects; `App` consumes that data and provides working navigation, real contact links, and résumé download.

- [x] Add behavioral component tests for navigation, truthful project presentation, and recruiter contact/download access; observe failure before implementation.
- [x] Implement the semantic shell using observed dark/editorial/lime reference direction, with minimal static section previews.
- [x] Add original-preserving responsive portrait derivatives and local font assets; document licenses and origins.
- [x] Keep intro, immersive motion, 3D, assistant, full case studies, and completed timeline sections deferred.

### Task 3: Documentation and verification

**Files:** `AGENTS.md`, `README.md`, `PROGRESS.md`, `DESIGN_SPEC.md`, `tests/e2e/shell.spec.ts`.

**Interfaces:** Consumes tooling and shell; produces reproducible setup and verification evidence.

- [x] Document source-grounded reference findings, implementation boundaries, content/asset editing, launch commands, and future phases.
- [x] Verify browser layouts at desktop, tablet, and mobile widths, navigation/keyboard behavior, reduced motion, assets, page errors, and internal links.
- [x] Run type checking, lint, formatting, unit tests, production build, and browser tests.
- [x] Obtain independent review; address material findings and record final results.
- [x] Verify original reference hashes and stop for Phase 2 review.

## Execution decisions

- The detailed user brief explicitly requests immediate file implementation and fixes the stack, design source, phase boundary, and deliverables. Proceed without an additional design approval gate.
- This is an empty project bootstrap, so initialize its repository in place instead of creating an unrelated checkout/worktree.
- Resolve the actual `refrences/` spelling in asset documentation; retain originals at their supplied paths.
- Three.js is deferred until a purposeful 3D implementation justifies the dependency.
