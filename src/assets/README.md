# Asset provenance and updates

Originals remain in the project-root `refrences/` directory. The folder/file spellings are preserved exactly. They are not imported into production except for explicit optimized/download copies.

| Original                                 | SHA-256                                                            |
| ---------------------------------------- | ------------------------------------------------------------------ |
| `refrences/portfolio-reference.mov.MOV`  | `8370e19b5e364e9549be1c58bb2806e6bec2ab10d083335170839d664519ddc5` |
| `refrences/portrait.webp`                | `3b7a8d73a9288228fcb24910421bb924a7e9d284f5fa32f97d4d58683cfc4e85` |
| `refrences/Sahil_Mukesh_Shah_Resume.pdf` | `e9eef71b2c9fd99fe540f67fe5854c8ba14f77d874aaa7a940c87b8daa8fea24` |

The portrait original is a 1086 × 1448 opaque RGB **PNG** with a `.webp` filename. The app uses two genuine WebP copies, produced with the installed `cwebp` utility:

```sh
cwebp -quiet -q 88 -resize 720 960 refrences/portrait.webp -o src/assets/images/portrait-720.webp
cwebp -quiet -q 88 refrences/portrait.webp -o src/assets/images/portrait-1086.webp
cp refrences/Sahil_Mukesh_Shah_Resume.pdf public/resume/Sahil_Mukesh_Shah_Resume.pdf
```

These are proportional resizing/encoding only. No AI generation, background replacement, facial changes, skin smoothing, clothing edits or body reshaping. The display uses CSS cropping and edge fading, without modifying the original. `Hero.tsx` sets intrinsic dimensions, responsive `srcSet`/`sizes` and high fetch priority; do not lazy-load the initial portrait.

The local FFmpeg build does not contain the libwebp encoder; `cwebp` is used instead. Neither image tools nor Python are required to run the website.

For future project assets, use `public/projects/<project-id>/`, preserve supplied originals outside public output as needed, and update the centralized `media` fields in `src/content/portfolio.ts`. Supply descriptive alt text for screenshots. Never substitute stock/fabricated screenshots for evidence of project functionality. No such media exists in Phase 2.

Fonts: see `fonts/README.md`. The supplied reference video is design research material; its screenshots depict another person's work and are documentation only.
