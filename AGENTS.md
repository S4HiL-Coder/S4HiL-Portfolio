# S4HiL portfolio — persistent project requirements

## Identity and objective

Build Sahil Mukesh Shah's professional hiring portfolio, branded **S4HiL**, for AI & Automation Developer, Full-Stack Developer, Software Developer, internships and full-time opportunities. Prioritize clear evidence, résumé access and recruiter contact.

## Current scope and working rules

- The current assignment is **Phase 2 only**: project foundation, tooling, typed content, assets, responsive shell, documentation and verification. Stop for review before Phase 3.
- Preserve existing functionality and unrelated work. Inspect before changing. Never modify original files in `refrences/`.
- The supplied paths differ from the brief: actual folder is `refrences/`, actual video is `portfolio-reference.mov.MOV`. Do not silently rename originals.
- Run `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm test`, `npm run build` and available Playwright checks before claiming completion. Report actual failures and limitations. Do not claim unexecuted tests passed.
- No automatic deployment, remote repository creation or publishing is part of Phase 2.

## Source of truth and content integrity

- Inspect `refrences/portfolio-reference.mov.MOV`, `refrences/portrait.webp` and `refrences/Sahil_Mukesh_Shah_Resume.pdf` before design/content decisions. Findings and limitations are in `DESIGN_SPEC.md` and `docs/reference-analysis/VIDEO_ANALYSIS.md`.
- Use the résumé as the professional facts source. Use the owner's current brief for project statuses when it differs from the résumé.
- Display **exactly three projects**: **Gym Automation System** (flagship; demo ready, owner reported), **SpendSync** (in development), **Jarvis AI** (coming soon).
- SpendSync's planned features must remain labeled planned. Jarvis's future Mac/PC synchronization and desktop automation are aspirations; no working demonstration or implemented architecture is supplied.
- Never invent project metrics, screenshots, stack implementations, public demos, live/repository links, certifications or career outcomes. Leave unavailable optional fields absent.
- Keep editable content in `src/content/portfolio.ts` with types in `src/content/types.ts`. Preserve distinctions between demonstrated skills, academic foundations, exposure and ongoing learning. Future section architecture lives in `src/content/sections.ts`.
- GitHub: https://github.com/S4HiL-Coder. LinkedIn: https://www.linkedin.com/in/sahilshah212006. Email: shahsahil669@gmail.com.
- Do not put the phone number in HTML, metadata or content configuration. The original downloadable résumé remains the supplied PDF, including its own original contact details; the user prohibits displaying the number separately.

## Design and portrait

- Primary visual source: supplied video. Premium cinematic dark design, oversized metallic typography, lime accents, editorial spacing, layered original portrait, custom navigation and an oversized footer.
- Avoid generic templates, stock project screenshots, repetitive rounded cards, random glows, excessive gradients and unnecessary glass effects.
- Preserve the supplied portrait's face, glasses, hair, skin, proportions and clothing. No regeneration or beautification. Non-destructive cropping, background removal, optimization and responsive positioning are permitted.
- The original `.webp` file is actually an opaque PNG. WebP derivatives are optimization only. Keep aspect ratio intact and avoid filters that alter the face.
- Exact source fonts, CSS values and responsive behavior are not recoverable from the video. Mark approximations honestly. Social-video stickers and browser chrome are not website UI.

## Stack and architecture

- React, TypeScript strict mode, Vite, Tailwind CSS and custom CSS; centralized tokens in `src/styles/tokens.css`.
- GSAP/ScrollTrigger and Lenis are installed for later phases. Import only when implemented, with cleanup and reduced-motion support. Three.js requires a purposeful use case and is deferred.
- Lucide icons, ESLint, Prettier, Vitest and Playwright. Exact dependency versions and lockfile must stay consistent; check compatibility before upgrading.
- Use semantic HTML, accessible names, visible keyboard focus, reduced motion and responsive desktop/tablet/mobile layouts. No horizontal overflow, console errors, broken anchors or unavailable-function buttons.
- Use free static hosting architecture, optimized local images/fonts, and lazy loading where appropriate. No paid APIs, exposed secrets, unnecessary backend or speculative dependencies.

## Later phases — not implemented by this foundation

3. Scripted multi-cursor construction intro (Architect, Designer, Engineer, Frontend, Motion, QA). Include Skip Intro, Replay Intro, reduced-motion/mobile behavior and no forced repeat on subsequent visits. Never block recruiter access or imply live agents are building the site.
4. Cinematic hero/introduction and orbital motion.
5. Immersive storytelling, capabilities, three project showcases, factual Jarvis technical direction.
6. Drip District experience, education and certifications using verified résumé facts.
7. Full résumé/contact experience, floating assistant and cinematic S4HiL footer. No fake chat or contact form.
8. Testing, optimization and deployment after review and authorization.
