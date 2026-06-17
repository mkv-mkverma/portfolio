# Manish Kumar Verma — Portfolio

A personal portfolio site for Manish Kumar Verma, Senior Software Engineer (Frontend Lead, React & Angular). Built as a single-page site with plain HTML, CSS, and JavaScript — no framework, no build step — so it stays easy to host and easy to edit.

**Live site:** _add your hosted URL here once deployed_

## Features

- One-page layout: hero, impact metrics, experience timeline, skills, awards, education, and contact
- "Impact console" section that counts up real, resume-backed metrics (deployment errors, test coverage, load time, bundle size, engagement, mentoring) as you scroll to it
- Responsive layout with a mobile hamburger nav
- Scroll-reveal animations, with `prefers-reduced-motion` respected throughout
- Direct résumé download button (PDF served from `assets/`)
- No dependencies, no build tools — open `index.html` and it just works

## Project structure

```
portfolio/
├── index.html      # all page content and structure
├── styles.css      # design tokens (colors, fonts) + all styling
├── script.js       # mobile nav, scroll-reveal, count-up animation
└── assets/
    └── Manish_Kumar_Verma_Resume.pdf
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

**Netlify Drop**
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the `portfolio` folder in
3. Get a live URL instantly

**GitHub Pages**
1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Set the source to the `main` branch, root folder
4. Your site will be live at `https://<username>.github.io/<repo-name>/`

## Customizing

- **Content** — edit the text directly in `index.html`; each section is clearly commented (`<!-- ===== EXPERIENCE ===== -->` etc.)
- **Colors & fonts** — all defined as CSS variables at the top of `styles.css` under `:root`; change a value once and it updates everywhere
- **Résumé file** — replace `assets/Manish_Kumar_Verma_Resume.pdf` with an updated version, keeping the same filename, or update the file name in the three download links in `index.html`

## License

Personal portfolio — content and résumé details belong to Manish Kumar Verma. Feel free to fork the code/structure for your own portfolio.
# portfolio
