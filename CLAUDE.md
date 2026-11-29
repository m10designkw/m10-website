# M10 website — notes for Claude

Arabic-first (RTL) Astro site for M10 Design Studio, deployed to GitHub Pages. Its one job: turn visitors into WhatsApp inquiries.

## Where things live
- Projects: `src/content/projects/<slug>/index.md` + its images (`<slug>-NN-2000.webp`, `-1200.webp`, `-600.webp`). Schema in `src/content.config.ts`.
- Services: `src/content/services/*.md` (`status: live | soon | hidden`).
- Studio facts: `src/data/site.json`. UI text (Arabic and English): `src/lib/site.ts`.
- Page logic: `src/views/*.astro`; `src/pages/` only picks the language.
- Brand: `public/brand/` (logos), colours in `src/styles/global.css`.

## Rules
- A project is published only when `draft: false` AND `client_consent: true`.
- Never invent projects, numbers, testimonials or awards. Unknown fields stay empty.
- No client names, plot or block numbers, exact addresses or faces. Area name only.
- Every image has Arabic and English alt text (`cover_alt_ar/en`, `gallery[].alt_ar/en`).
- Arabic copy: Kuwaiti, plural "we", no English words inside Arabic sentences.
- Orange `#F57A14` is the only accent. Text on orange is charcoal, never white (contrast). No gradients or other oranges.
- Work on a branch, open a PR. The PR checks run the build, the alt-text check and mobile Lighthouse (90+).
- Internal links go through `u()` / `lp()` in `src/lib/site.ts` so they work under the Pages base path.
