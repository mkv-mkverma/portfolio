# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page personal portfolio site for Manish Kumar Verma (Senior Software Engineer / Frontend Lead), deployed as a static site. Plain HTML/CSS/JS — **no build step, no package manager, no framework, no test suite**. Don't introduce a bundler, npm dependency, or CSS preprocessor unless explicitly asked; the whole point of this repo is that `index.html` works by being opened directly.

## Commands

There is no `package.json`, no lint config, and no test runner in this repo — don't assume `npm run *` commands exist.

- **Preview locally:** `python3 -m http.server 8000` from the repo root, then visit `http://localhost:8000` (needed so relative paths/downloads behave like production; opening `index.html` directly also mostly works).
- **No build/lint/test commands exist.** Validate changes by loading the page in a browser (or headless Chrome) and checking the console/visual result directly.

## Architecture

Three files carry the entire site:

- **`index.html`** — all content and structure. Sections are anchor-addressable (`#top`, `#impact`, `#experience`, `#skills`, `#awards`, `#education`, `#contact`) and match the nav links and the scroll-spy logic in `script.js`. Content (job history, dates, skills, awards) is sourced from Manish's résumé — treat that as ground truth over what's currently on the page if the two ever disagree, and don't invent details (e.g. award months) that the résumé doesn't specify.
- **`styles.css`** — all design tokens live as CSS custom properties in `:root` (colors, gradients, glass-effect values, type, spacing/radius scale). The visual language is "aurora glass": a fixed animated gradient-mesh backdrop (`.aurora`) behind frosted glass panels (`.glass` / `.glass-interactive` primitives). Change a token once in `:root` and it propagates everywhere — prefer that over hand-tuning individual rules. Responsive breakpoints are `900px` and `760px` (mobile nav becomes a fixed glass drawer below `760px`).
- **`script.js`** — a single IIFE, no dependencies. Four independent behaviors: mobile nav toggle, scroll-reveal (`[data-reveal]` + `IntersectionObserver`), count-up stats (`[data-stat]` with `data-value`/`data-suffix`), and nav scroll-spy (matches section `id`s against `nav-links a[href^="#"]`). All motion respects `prefers-reduced-motion` — keep that guard when touching animation code.

### SEO/meta surface

The site has a full SEO pass that must stay internally consistent when content changes: `index.html` `<head>` (title/description/canonical/Open Graph/Twitter/`Person` JSON-LD), `sitemap.xml`, `robots.txt`, `site.webmanifest`, and `favicon.svg` + `assets/favicon-32.png` + `assets/apple-touch-icon.png` + `assets/og-image.png`. All of these hardcode the canonical URL `https://mkv-mkverma.github.io/portfolio/` (the repo's default GitHub Pages URL — there's no custom domain/CNAME). If the hero copy or headline changes, `assets/og-image.png` should be regenerated to match (it was produced by rendering an HTML mockup with headless Chrome and screenshotting it — there's no source template checked in).

### Deployment

Static hosting, no CI. Intended path is GitHub Pages from `main` (repo is `mkv-mkverma/portfolio`) — see README.md for the Pages/Netlify steps. Pushing to `main` is effectively a deploy once Pages is enabled, so treat changes there accordingly.

## Known environment gotcha

If you use headless Chrome for visual verification in this environment: launching it with `--user-data-dir` unset (or pointed at a real profile) can attach to the user's actual running Chrome session instead of a sandboxed instance. Always pass an isolated `--user-data-dir` under a scratch directory. Separately, the CLI `--screenshot` flag has been observed to silently fail to rasterize thin (~2px) elements (e.g. the mobile hamburger icon) even when they're confirmed correct via computed styles — prefer driving screenshots through the DevTools Protocol (`Page.captureScreenshot`) over the `--screenshot` CLI flag if a screenshot looks suspiciously wrong.
