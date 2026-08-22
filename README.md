# Manish Kumar Verma — Portfolio

A personal portfolio site for Manish Kumar Verma, Senior Software Engineer (Frontend Lead, Angular & React). Built as a single-page site with plain HTML, CSS, and JavaScript — no framework, no build step — so it stays easy to host and easy to edit.

**Live site:** https://mkv-mkverma.github.io/portfolio/ _(enable GitHub Pages under Settings → Pages to go live)_

## Design

"Aurora glass" — a dark, animated gradient-mesh backdrop with frosted glass panels, gradient-text highlights, and glowing accents. Built to read as a modern product, not a resume printout.

## Features

- One-page layout: hero, impact metrics, experience timeline, skills, awards, education, and contact
- Scroll-spy nav that highlights the current section
- Animated impact stats that count up as you scroll to them
- Responsive layout with a mobile glass-panel nav
- Scroll-reveal animations, with `prefers-reduced-motion` respected throughout
- Direct résumé download button (PDF served from `assets/`)
- Full SEO pass: descriptive meta tags, Open Graph + Twitter Card tags, a `Person` JSON-LD structured data block, `sitemap.xml`, `robots.txt`, canonical URL, and a custom favicon/OG image
- No dependencies, no build tools — open `index.html` and it just works

## Project structure

```
portfolio/
├── index.html            # all page content, structure, and SEO/meta tags
├── styles.css             # design tokens (colors, fonts, glass effects) + all styling
├── script.js               # mobile nav, scroll-spy, scroll-reveal, count-up animation
├── favicon.svg              # scalable favicon
├── robots.txt                # crawler rules + sitemap pointer
├── sitemap.xml                 # sitemap for search engines
├── site.webmanifest              # PWA-style manifest (icons, theme color)
└── assets/
    ├── Manish_Kumar_Verma_Resume.pdf
    ├── og-image.png            # 1200x630 social share image
    ├── favicon-32.png
    └── apple-touch-icon.png
```

## Running it locally

No build step is required. Either:

- Open `index.html` directly in a browser, or
- Serve it locally so relative paths and downloads behave exactly as they will in production:

```bash
# from the portfolio folder
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploying

Any static host works. Two quick options:

**GitHub Pages** (matches the URLs already set in this repo's meta tags/sitemap)
1. Push this repo to GitHub as `mkv-mkverma/portfolio`
2. Go to **Settings → Pages**
3. Set the source to the `main` branch, root folder
4. Your site will be live at `https://mkv-mkverma.github.io/portfolio/`

**Netlify Drop**
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the `portfolio` folder in
3. Get a live URL instantly — if you use a custom domain, update the URLs in `index.html`, `sitemap.xml`, and `robots.txt` to match

## Customizing

- **Content** — edit the text directly in `index.html`; each section is clearly commented (`<!-- ===== EXPERIENCE ===== -->` etc.)
- **Colors & effects** — all defined as CSS variables at the top of `styles.css` under `:root`; change a value once and it updates everywhere
- **Résumé file** — replace `assets/Manish_Kumar_Verma_Resume.pdf` with an updated version, keeping the same filename
- **Social preview image** — regenerate `assets/og-image.png` if you update the hero copy, so shared links stay accurate

## License

Personal portfolio — content and résumé details belong to Manish Kumar Verma. Feel free to fork the code/structure for your own portfolio.
# portfolio
