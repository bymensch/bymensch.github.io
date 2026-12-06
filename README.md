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
- **Contact form:** set `data-endpoint` on `<form id="form">` in `index.html` to a Formspree URL (for example `https://formspree.io/f/abcdwxyz`) to receive messages by email directly. While it's empty, the form opens the visitor's email app instead.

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
