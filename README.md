# bymensch.xyz

Website of **bymensch**, a product & innovation studio. Live at https://bymensch.xyz

Plain HTML, CSS and JavaScript. No build step: every change pushed to `main` is published by GitHub Pages within a minute or two.

## Files

| File | What it holds |
|---|---|
| `index.html` | Page structure and fixed text: headline, beliefs, "How it works", contact, footer, search and sharing tags |
| `assets/js/main.js` | Services, audiences and form topics (the data at the top of the file) |
| `assets/css/style.css` | All styling. Brand colours are at the top: `--blue` (Build), `--orange` (Innovate) |
| `assets/img/` | Favicon, phone icon and the LinkedIn/social preview image (`og-image.png`, 1200×630) |
| `CNAME` | Custom domain: `bymensch.xyz` |
| `404.html` | "Page not found" page |

## Common edits

- **Headline or intro:** `index.html`, inside `<section class="band hero">`.
- **A service:** in `assets/js/main.js`, find it in `const P=[...]`. Fields: `n` name, `l` one-line promise, `d` description, `g` what you walk away with, `t` typical length, `a` audiences (`s` startups, `g` growing companies, `c` enterprises, `p` public & impact).
- **Audience promises per pillar:** the `pr:{...}` object of each pillar in `main.js`.
- **Contact:** there's no form and no third-party service. "Email us" opens the visitor's email app with a short template (subject and body are built in `assets/js/main.js`, function `mailto`), and "Copy email" copies the address. The topic chips come from `topics` in the same file.

## Domain (GoDaddy DNS)

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | bymensch.github.io |

Then in GitHub: **Settings → Pages**, check the custom domain is `bymensch.xyz` and tick **Enforce HTTPS**.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Service and pillar pages

`/build/`, `/innovate/`, `/collaborate/` and the 12 service pages under them are generated. Don't edit them by hand:

1. Change service names, one-liners, descriptions, deliverables or timing in `assets/js/main.js` (the `P` data), or the "why it matters", steps and "good fit" copy in `tools/build-pages.js`.
2. Run `node tools/build-pages.js` from the repository root. It rebuilds those pages and `sitemap.xml`, reusing the header and footer from `index.html`.

## Styles and design tokens

Every page uses one stylesheet: `assets/css/style.css`. There are no `<style>` blocks or inline `style=""` attributes.

- **Tokens** live at the top of the file in `:root`: colours, fonts, radii and timings. Change a token there and it changes on every page.
- **Pillar themes:** pillar and service pages set `t-b`, `t-o` or `t-w` on `<body>`. That sets `--pc` (the pillar colour) and the accent used for icons and links.
- **Spacing utilities** (`pt-0`, `mt-20`, `bt` and so on) sit at the bottom of the file and replace the old inline styles.
- **Logging:** the site's own code doesn't log anything to the browser console. Console lines from Amplitude come from the embedded ADPList reviews widget, which is ADPList's code running in its own frame.
