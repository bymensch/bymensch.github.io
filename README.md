# bymensch.xyz

Website of **bymensch**, a product & innovation studio. Live at https://bymensch.xyz

Built with [Astro](https://astro.build), which turns the files in `src/` into plain, fast HTML pages. Every push to `main` builds the site and publishes it to GitHub Pages automatically (about 1–2 minutes). There are no paid services involved.

## Files

| Path | What it holds |
|---|---|
| `src/data/site.js` | **All content:** services, audiences, recommendations, contact topics, and the extra copy for service pages |
| `src/pages/` | One file per page. `index.astro` is the homepage, `[pillar]/` builds the pillar and service pages from the data |
| `src/layouts/Base.astro` | Shared page frame: head and meta tags, header, footer, styles, scripts |
| `src/components/` | Reusable pieces: header, footer, service card, "Let’s talk" band |
| `src/styles/style.css` | The one stylesheet. Design tokens (colours, fonts, radii, shadows, timings) are at the top in `:root` |
| `src/scripts/` | Browser behaviour only: menus (`nav.js`), homepage interactions (`home.js`), calculator (`calculator.js`) |
| `public/` | Files copied as they are: images, `CNAME` (custom domain), `robots.txt` |
| `.github/workflows/deploy.yml` | Builds and publishes the site on every push to `main` |

`sitemap.xml` and the 404 page are generated too.

## Common edits

- **A service:** in `src/data/site.js`, find it in `P`. Fields: `n` name, `l` one-line promise, `d` description, `g` what you walk away with, `t` typical length, `a` audiences (`s` startups, `g` growing companies, `c` enterprises, `p` public & impact). Its page copy ("why it matters", steps, good fit) is in `X` in the same file.
- **Audience promises per pillar:** the `pr` object of each pillar in `P`.
- **A recommendation:** `recs` in `src/data/site.js`.
- **Homepage text:** `src/pages/index.astro`.
- **Colours, fonts, spacing:** the tokens at the top of `src/styles/style.css`.
- **Quick text fixes** can be made directly on github.com: edit the file and commit, and the site rebuilds itself.

## Work on it locally

Needs [Node.js](https://nodejs.org) 22.23 or newer.

```bash
npm install
```

```bash
npm run dev
```

Opens a live preview at http://localhost:4321 that refreshes as you edit. `npm run build` makes the production version in `dist/`, and `npm run preview` serves it.

## Styles

- **Tokens:** change a value in `:root` and it changes on every page.
- **Pillar themes:** pillar and service pages set `t-b`, `t-o` or `t-w` on `<body>`, which sets `--pc` (the pillar colour) and the accent for icons and links.
- **Utilities** (`pt-0`, `mt-20`, `bt` and so on) are at the bottom of the stylesheet. Pages use no inline styles.

## Logging

The site’s own code doesn’t log anything to the browser console. Console lines from Amplitude come from the embedded ADPList reviews widget, which is ADPList’s code running in its own frame.

## Domain (GoDaddy DNS)

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | bymensch.github.io |

Then in GitHub: **Settings → Pages**, check the custom domain is `bymensch.xyz` and tick **Enforce HTTPS**.

GitHub **Settings → Pages → Build and deployment → Source** must be set to **GitHub Actions**.
