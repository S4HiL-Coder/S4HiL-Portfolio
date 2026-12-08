# S4HiL design specification — Phase 2

## Authority and scope

This foundation follows the owner's brief and the supplied video. It prepares a static responsive shell; it does not implement the final cinematic hero, cursor intro, orbital choreography, immersive project experience or assistant. The full observational report, timestamps, contact sheets and representative frames are in [the reference analysis](docs/reference-analysis/VIDEO_ANALYSIS.md).

## Reference inspection

Actual source: `refrences/portfolio-reference.mov.MOV`. It is a 1080 × 1920 HEVC portrait social clip, 14.866667 seconds at 30 fps. The embedded desktop page is approximately 1080 × 490 recorded pixels at source y≈758–1248; the remainder includes black padding, social copy and browser chrome. It is not a mobile layout sample.

Container metadata reports 447 frames; full decoding consistently yields **446**, with continuous timestamps 0.000–14.833 seconds. All 446 decoded frames were inspected in 15 chronological contact sheets, with full-resolution keyframes for the main layouts. This supplies complete temporal coverage at thumbnail scale, not individually legible fine print on every frame. Twenty-four representative JPEGs, a lossless hero PNG, an overview, metadata and 74 change-detection timestamps are retained in `docs/reference-analysis/`. Originals remain unchanged.

| Time        | Observed composition / transition                                                                                                                                                                      |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 0–4.1 s     | Giant silver PORTFOLIO behind a centered cutout suited portrait. Faint rings and lime orbit lights. A short fade/reset is followed by letters rising through masks in a stagger and a portrait reveal. |
| 4.1–6.5 s   | Large Intro heading, portrait left, charcoal biography panel right, small technology strip.                                                                                                            |
| 6.7–8.1 s   | IMAGINE → ENGINEER → LAUNCH statement with floating project previews, orbit details and metallic spheres.                                                                                              |
| 8.1–9.4 s   | Numbered services rows, fine rules, arrows and muted olive hover states.                                                                                                                               |
| 9.5–12.3 s  | SELECTED WORK, then six spacious alternating image/text project rows. Sahil's version must contain exactly three.                                                                                      |
| 12.3–13.1 s | AI engine heading, tab-like category labels, large technical detail and diagram panel. These are the reference author's features, not evidence of Jarvis implementation.                               |
| 13.1–13.6 s | Open chronological journey list with small dates and technology labels.                                                                                                                                |
| 13.6–end    | Contact and oversized identity footer, increasingly obscured by social-video overlays.                                                                                                                 |

## Visual decisions

- **Canvas:** near-black `#090909`; secondary surface `#111111`; fine rules `#2b2b28`.
- **Text:** off-white `#eeeeeb`; muted copy `#a2a29e`; lime `#d0ff00` for sparse emphasis and keyboard focus.
- **Display:** locally hosted Inter Variable at heavy weights, tight tracking and large fluid sizes. The metallic finish is limited to the PORTFOLIO title. The exact reference font is unknown; Inter is an implementation approximation. Georgia italic provides a small editorial contrast in the static shell.
- **Spacing:** fluid page gutters of 20–88 px; maximum content width 1440 px; section spacing 80–144 px. Use open rows and rules rather than a repeated card grid.
- **Navigation:** persistent restrained header, real anchors, résumé download, accessible mobile disclosure. Reference nav is tiny; the new shell gives controls usable hit areas and visible focus.
- **Content hierarchy:** identity and contact first, concise factual introduction, three ordered project previews with honest status labels, contact and a static oversized wordmark. Full skills, timeline and certificate presentations remain later-phase work; their sourced content is already typed.

Colors, CSS sizes and motion timing above are implementation decisions informed by the recording, not extracted source values. The video's rapid scrolling may be edited or accelerated and must not determine future reading time.

## Portrait and asset treatment

`refrences/portrait.webp` is actually a **1086 × 1448 RGB PNG**, without alpha. It shows Sahil in glasses and a black suit against a dark warm studio background, with substantial headroom. It is not the reference author's portrait and does not have the same pose or cutout.

The shell uses real WebP derivatives at 720 × 960 (20,230 bytes) and 1086 × 1448 (38,006 bytes), down from the 1,677,240-byte original. Encoding and proportional resize are the only pixel operations. CSS crops/fades the displayed edges non-destructively; the face, clothing and body are not regenerated or retouched. A careful transparent cutout may be considered in Phase 4; no such cutout is claimed here.

No project screenshots, logos or demos were supplied. Their optional typed media fields stay empty. The reference's screenshots and career content are not reused as Sahil's work. The original résumé is copied unchanged into the download directory.

## Motion and responsive contract

Phase 2 uses native smooth anchor scrolling and short link color transitions. `prefers-reduced-motion: reduce` disables both. GSAP and Lenis are installed but intentionally not imported into the current bundle. No Three.js dependency is justified yet.

Future motion should use explicit stage lifecycles, GSAP context cleanup, responsive timelines, a reduced-motion static state, and immediate content access. The multi-cursor intro is a new owner-requested concept, not something observed in the video; implement it only in Phase 3, with Skip/Replay and session persistence.

The video contains no demonstrable tablet, mobile, keyboard, loading, error, reduced-motion, chat-open or successful form-submission states. The foundation therefore makes its own layout decisions: desktop three-part hero composition; narrow-screen portrait followed by two compact role/contact columns; stacked about and project rows; mobile disclosure navigation. Automated target viewports are 1440 × 1000, 768 × 1024 and 390 × 844.

## Reconstruction limits

- Exact fonts, source CSS, viewport/device scale, easing and whether specific transitions are time- or scroll-driven cannot be recovered.
- Leaves cross browser chrome; ducks, emojis and a white social frame cover both page and chrome. Treat these as video overlays, not required website elements.
- The footer is partly obscured, so only its broad oversized identity hierarchy is established.
- A floating chat pill is visible but no interaction is shown. It does not establish working assistant infrastructure.
- No source code, project media or original portfolio website URL was supplied. This phase documents the evidence and prepares the foundation, rather than claiming a finished reconstruction.
